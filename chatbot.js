// "Aura" assistant: executes smart-home commands via a local intent engine; uses Claude for open questions when a key is set.
const Device = require("../models/Device");
const energy = require("./energy");
const { predict } = require("./maintenanceModel");

const ROOMS = ["living room", "kitchen", "utility", "entrance"];
const findTargets = (text, devices) => {
  const t = text.toLowerCase();
  const room = ROOMS.find((r) => t.includes(r));
  const kw = [["light", "light"], ["thermostat", "thermostat"], ["temperature", "thermostat"], ["hvac", "hvac"], ["ac ", "hvac"], ["vacuum", "robot_vacuum"],
    ["fridge", "refrigerator"], ["speaker", "speaker"], ["music", "speaker"], ["camera", "camera"], ["washer", "washer"]];
  const type = (kw.find(([k]) => (t + " ").includes(k)) || [])[1];
  if (!type && !room) return [];
  return devices.filter((d) => (!type || d.type === type) && (!room || d.room.toLowerCase() === room));
};

async function parseIntent(message, devices) {
  const t = message.toLowerCase().trim();
  const num = (t.match(/(\d{1,3})\s*(?:%|degrees|°|c\b)?/) || [])[1];
  if (/\b(energy|power|electricity|bill|cost|kwh)\b/.test(t)) {
    const live = devices.filter((d) => d.state.on).reduce((s, d) => s + d.powerW, 0);
    const next = energy.forecast(live, 24).reduce((s, h) => s + h.kwh, 0);
    return { reply: `Your home is drawing about ${live} W right now. I forecast ${next.toFixed(1)} kWh over the next 24 hours, roughly ₹${energy.costINR(next)}.`, intent: "energy" };
  }
  if (/\b(health|maintenance|service|repair|broken|status)\b/.test(t)) {
    const ranked = devices.map((d) => ({ d, p: predict(d.telemetry || {}) })).sort((a, b) => b.p.probability - a.p.probability);
    const top = ranked[0];
    return { reply: `Highest risk: ${top.d.name} at ${Math.round(top.p.probability * 100)}% chance of needing service (${top.p.risk}). ${top.p.advice}`, intent: "maintenance" };
  }
  const targets = findTargets(t, devices);
  const on = /\b(turn on|switch on|start|enable|open)\b/.test(t) || /\bon\b/.test(t) && !/\boff\b/.test(t);
  const off = /\b(turn off|switch off|stop|disable|shut)\b/.test(t) || /\boff\b/.test(t);
  if (targets.length && (on || off || /\b(set|dim|brighten|change)\b/.test(t))) {
    for (const d of targets) {
      if (off) d.state.on = false;
      else { d.state.on = true; if (num && /\b(set|to|dim|brighten|change)\b/.test(t)) d.state.value = Math.min(+num, d.type === "light" || d.type === "speaker" ? 100 : 30); }
      await d.save();
    }
    const names = targets.map((d) => d.name).join(", ");
    return { reply: `Done. ${off ? "Turned off" : "Updated"}: ${names}.`, intent: "control", changed: targets.map((d) => String(d._id)) };
  }
  if (/\b(hello|hi|hey)\b/.test(t)) return { reply: "Hi, I'm Aura. Try \"turn off kitchen lights\", \"set thermostat to 21\" or \"which device needs service?\"", intent: "greet" };
  return null;
}

async function askClaude(message, devices) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  try {
    const ctx = devices.map((d) => `${d.name} (${d.room}) ${d.state.on ? "on" : "off"} health ${d.health}%`).join("; ");
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5", max_tokens: 300,
        system: `You are Aura, a concise smart-home assistant. Home state: ${ctx}. Answer in 2 sentences max.`,
        messages: [{ role: "user", content: message }] }),
    });
    const data = await r.json();
    return data.content?.[0]?.text || null;
  } catch { return null; }
}

async function respond(message, owner) {
  const devices = await Device.find({ owner });
  const local = await parseIntent(message, devices);
  if (local) return local;
  const llm = await askClaude(message, devices);
  return { reply: llm || "I can control lights, thermostat, HVAC, vacuum and more, and report energy use or device health. What would you like?", intent: llm ? "llm" : "fallback" };
}
module.exports = { respond, parseIntent };
