const router = require("express").Router();
const Device = require("../models/Device");
const { protect } = require("../middleware/auth");
const { predict, model } = require("../services/maintenanceModel");
const energy = require("../services/energy");
const { respond } = require("../services/chatbot");
router.use(protect);

router.get("/maintenance", async (req, res) => {
  const devices = await Device.find({ owner: req.user.id });
  const items = devices.map((d) => ({ id: d._id, name: d.name, type: d.type, room: d.room, ...predict(d.telemetry || {}) }))
    .sort((a, b) => b.probability - a.probability);
  const overall = items.length ? Math.round(items.reduce((s, i) => s + i.health, 0) / items.length) : 100;
  res.json({ overall, model: model.metrics, items });
});
router.get("/energy", async (req, res) => {
  const devices = await Device.find({ owner: req.user.id });
  const live = devices.filter((d) => d.state.on).reduce((s, d) => s + d.powerW, 0);
  const series = energy.forecast(live, 24);
  const total = series.reduce((s, p) => s + p.kwh, 0);
  res.json({ liveWatts: live, series, totalKwh: +total.toFixed(1), costINR: energy.costINR(total) });
});
router.post("/chat", async (req, res) => {
  const message = String(req.body.message || "").slice(0, 500).trim();
  if (!message) return res.status(422).json({ message: "Type a message first." });
  const out = await respond(message, req.user.id);
  if (out.changed) req.app.get("io")?.to(String(req.user.id)).emit("devices:refresh");
  res.json(out);
});
module.exports = router;
