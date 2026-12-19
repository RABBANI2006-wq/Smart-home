require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const { connectDB, closeDB } = require("./config/db");
const { verify } = require("./middleware/auth");
const maintenance = require("./services/maintenanceModel");
const energy = require("./services/energy");
const simulator = require("./services/simulator");

(async () => {
  try { await connectDB(); } catch (e) { console.error("\n[fatal] " + e.message + "\n"); process.exit(1); }
  maintenance.init(); energy.init();
  const server = http.createServer(app);
  const io = new Server(server, { cors: { origin: process.env.CLIENT_ORIGIN?.split(",") || "*" } });
  io.use((socket, next) => { try { socket.user = verify(socket.handshake.auth.token); next(); } catch { next(new Error("unauthorized")); } });
  io.on("connection", (socket) => { socket.join(String(socket.user.id)); socket.emit("ready", { user: socket.user.name }); });
  app.set("io", io);
  simulator.start(io);
  const port = process.env.PORT || 5000;
  for (const sig of ["SIGINT", "SIGTERM"]) process.on(sig, async () => { await closeDB(); process.exit(0); });
  server.listen(port, () => console.log(`[server] http://localhost:${port}`));
})();
