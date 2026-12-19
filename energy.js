const fs = require("fs");
const path = require("path");
let profile = Array(24).fill(0.5);
function init() {
  const f = [path.join(__dirname, "../../../dataset/energy_usage.csv"), path.join(__dirname, "../../dataset/energy_usage.csv")].find(fs.existsSync);
  if (!f) return;
  const rows = fs.readFileSync(f, "utf8").trim().split(/\r?\n/).slice(1).map((l) => l.split(",").map(Number));
  const sum = Array(24).fill(0), cnt = Array(24).fill(0);
  rows.forEach(([, h, k]) => { sum[h] += k; cnt[h]++; });
  profile = sum.map((s, i) => +(s / cnt[i]).toFixed(3));
}
// Hourly profile from history, scaled by the home's live load vs a 1.2kW baseline
function forecast(liveWatts = 1200, hoursAhead = 24) {
  const scale = Math.max(0.4, liveWatts / 1200);
  const now = new Date().getHours();
  return Array.from({ length: hoursAhead }, (_, i) => {
    const h = (now + i) % 24;
    return { hour: `${String(h).padStart(2, "0")}:00`, kwh: +(profile[h] * scale).toFixed(2) };
  });
}
const costINR = (kwh, rate = 7.5) => +(kwh * rate).toFixed(2);
module.exports = { init, forecast, costINR, get profile() { return profile; } };
