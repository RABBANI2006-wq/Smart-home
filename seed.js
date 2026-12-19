const fs = require("fs");
const path = require("path");
const Device = require("./models/Device");
function load() {
  const f = [path.join(__dirname, "../../dataset/devices_seed.json"), path.join(__dirname, "../dataset/devices_seed.json")].find(fs.existsSync);
  return f ? JSON.parse(fs.readFileSync(f, "utf8")) : [];
}
async function seedDevicesFor(owner) {
  const docs = load().map((d) => ({ ...d, owner }));
  if (docs.length) await Device.insertMany(docs);
}
module.exports = { seedDevicesFor };
