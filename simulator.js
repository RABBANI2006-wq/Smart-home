// Real-time telemetry simulator -> Socket.IO
const Device = require("../models/Device");
const { predict } = require("./maintenanceModel");
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const jitter = (v, s) => v + (Math.random() - 0.5) * s;

function start(io, intervalMs = 2000) {
  setInterval(async () => {
    try {
      const devices = await Device.find();
      for (const d of devices) {
        const t = d.telemetry || {};
        const wear = Math.min(1, ((100 - d.health) / 100) * 1.8); // older appliances start with realistic wear
        d.telemetry = {
          temperature_c: clamp(jitter(t.temperature_c ?? 36 + wear * 30, 1.2), 20, 90),
          vibration_mm_s: clamp(jitter(t.vibration_mm_s ?? 0.8 + wear * 3, 0.15), 0, 8),
          current_a: clamp(jitter(t.current_a ?? 4 + wear * 3, 0.2), 0, 15),
          runtime_hours: (t.runtime_hours ?? wear * 9000) + 0.01,
          error_count: t.error_count ?? Math.round(wear * 6),
        };
        if (["camera", "speaker", "light", "thermostat"].includes(d.type)) d.telemetry.vibration_mm_s = 0.3;
        const ai = predict(d.telemetry);
        d.health = clamp(Math.round(d.health * 0.9 + ai.health * 0.1), 0, 100);
        await d.save();
        io.to(String(d.owner)).emit("telemetry", {
          id: d._id, health: d.health, telemetry: d.telemetry,
          power: d.state.on ? Math.round(d.powerW * (0.9 + Math.random() * 0.2)) : 0,
          risk: ai.risk, probability: ai.probability,
        });
      }
    } catch (e) { console.error("[sim]", e.message); }
  }, intervalMs);
}
module.exports = { start };
