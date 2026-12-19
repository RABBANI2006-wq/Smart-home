const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
  name: { type: String, required: true, trim: true },
  type: { type: String, required: true, enum: ["thermostat","hvac","speaker","light","refrigerator","robot_vacuum","camera","washer"] },
  room: { type: String, required: true },
  state: { on: { type: Boolean, default: false }, value: { type: Number, default: 0 } },
  powerW: { type: Number, default: 10 },
  health: { type: Number, default: 100, min: 0, max: 100 },
  telemetry: { temperature_c: Number, vibration_mm_s: Number, current_a: Number, runtime_hours: Number, error_count: Number },
}, { timestamps: true });
module.exports = mongoose.model("Device", schema);
