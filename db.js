const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
let memServer;
mongoose.set("strictQuery", true);

async function tryConnect(uri, label) {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    console.log(`[db] connected to ${label}`);
    return true;
  } catch (e) {
    console.warn(`[db] ${label} unavailable: ${e.message.split("\n")[0]}`);
    try { await mongoose.disconnect(); } catch { /* ignore */ }
    return false;
  }
}

// Embedded MongoDB that saves to server/.data/mongo, so accounts and devices survive restarts.
async function startEmbedded() {
  const { MongoMemoryServer } = require("mongodb-memory-server");
  const dbPath = path.join(__dirname, "../../.data/mongo");
  fs.mkdirSync(dbPath, { recursive: true });
  memServer = await MongoMemoryServer.create({ instance: { dbPath, storageEngine: "wiredTiger" } });
  await mongoose.connect(memServer.getUri("aurahome"));
  console.log(`[db] connected to embedded MongoDB (data saved in ${path.relative(process.cwd(), dbPath) || dbPath})`);
}

// Order: MONGO_URI (Atlas / Docker / local) -> local mongod -> embedded MongoDB (zero setup)
async function connectDB() {
  const explicit = process.env.MONGO_URI?.trim();
  const isLocal = !explicit || /(localhost|127\.0\.0\.1|\[::1\])/.test(explicit);
  if (explicit) {
    if (await tryConnect(explicit, "MONGO_URI")) return;
    if (!isLocal || process.env.NODE_ENV === "production")
      throw new Error("MONGO_URI is set but MongoDB is not reachable. Check the URI, password and (Atlas) Network Access IP list. Run: npm run setup:db");
  } else if (await tryConnect("mongodb://127.0.0.1:27017/aurahome", "local MongoDB (127.0.0.1:27017)")) return;
  try { await startEmbedded(); return; }
  catch (e) { console.warn(`[db] embedded MongoDB failed: ${e.message.split("\n")[0]}`); }
  throw new Error("No MongoDB available.\n  Easiest fix: run `npm run setup:db` and pick Atlas (free) or Local.\n  The embedded database needs internet once to download MongoDB (about 100 MB).");
}
async function closeDB() { try { await mongoose.disconnect(); await memServer?.stop(); } catch { /* ignore */ } }
const dbState = () => ["disconnected", "connected", "connecting", "disconnecting"][mongoose.connection.readyState] || "unknown";
module.exports = { connectDB, closeDB, dbState };
