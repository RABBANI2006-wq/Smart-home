const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const { dbState } = require("./config/db");
const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(",") || true }));
app.use(express.json({ limit: "50kb" }));
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));
app.use("/api", rateLimit({ windowMs: 60_000, limit: 300 }));
let requests = 0;
app.use((_req, _res, next) => { requests++; next(); });
app.get("/api/health", (_req, res) => {
  const db = dbState();
  res.status(db === "connected" ? 200 : 503).json({
    status: db === "connected" ? "ok" : "degraded", db, uptimeSec: Math.round(process.uptime()),
    memoryMB: Math.round(process.memoryUsage().rss / 1048576), requests, time: new Date().toISOString(),
  });
});
app.use("/api/auth", require("./routes/auth"));
app.use("/api/devices", require("./routes/devices"));
app.use("/api/ai", require("./routes/ai"));
app.use((_req, res) => res.status(404).json({ message: "Not found" }));
app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ message: "Something went wrong on our side." }); });
module.exports = app;
