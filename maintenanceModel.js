// Logistic regression trained at startup on dataset/maintenance_data.csv
const fs = require("fs");
const path = require("path");
const FEATURES = ["runtime_hours", "temperature_c", "vibration_mm_s", "current_a", "error_count"];
const model = { w: FEATURES.map(() => 0), b: 0, mean: [], std: [], metrics: null, trained: false };
const sigmoid = (z) => 1 / (1 + Math.exp(-z));

function loadCSV(file) {
  const [head, ...lines] = fs.readFileSync(file, "utf8").trim().split(/\r?\n/);
  const cols = head.split(",");
  return lines.map((l) => Object.fromEntries(l.split(",").map((v, i) => [cols[i], isNaN(+v) ? v : +v])));
}

function train(rows, { epochs = 400, lr = 0.1 } = {}) {
  const X = rows.map((r) => FEATURES.map((f) => r[f]));
  const y = rows.map((r) => r.needs_service);
  const n = X.length, d = FEATURES.length;
  model.mean = FEATURES.map((_, j) => X.reduce((s, r) => s + r[j], 0) / n);
  model.std = FEATURES.map((_, j) => Math.sqrt(X.reduce((s, r) => s + (r[j] - model.mean[j]) ** 2, 0) / n) || 1);
  const Z = X.map((r) => r.map((v, j) => (v - model.mean[j]) / model.std[j]));
  const split = Math.floor(n * 0.8);
  const w = Array(d).fill(0); let b = 0;
  for (let e = 0; e < epochs; e++) {
    const gw = Array(d).fill(0); let gb = 0;
    for (let i = 0; i < split; i++) {
      const p = sigmoid(Z[i].reduce((s, v, j) => s + v * w[j], b));
      const err = p - y[i];
      for (let j = 0; j < d; j++) gw[j] += err * Z[i][j];
      gb += err;
    }
    for (let j = 0; j < d; j++) w[j] -= (lr * gw[j]) / split;
    b -= (lr * gb) / split;
  }
  model.w = w; model.b = b; model.trained = true;
  let ok = 0;
  for (let i = split; i < n; i++) ok += (sigmoid(Z[i].reduce((s, v, j) => s + v * w[j], b)) > 0.5 ? 1 : 0) === y[i] ? 1 : 0;
  model.metrics = { accuracy: +(ok / (n - split)).toFixed(3), trainRows: split, testRows: n - split };
  return model.metrics;
}

function predict(t) {
  const z = FEATURES.reduce((s, f, j) => s + (((t[f] ?? model.mean[j]) - model.mean[j]) / model.std[j]) * model.w[j], model.b);
  const p = sigmoid(z);
  const contributions = FEATURES.map((f, j) => ({ feature: f, impact: +(((t[f] ?? model.mean[j]) - model.mean[j]) / model.std[j] * model.w[j]).toFixed(2) }))
    .sort((a, b) => b.impact - a.impact);
  const risk = p > 0.75 ? "high" : p > 0.4 ? "medium" : "low";
  return {
    probability: +p.toFixed(3), risk,
    health: Math.round((1 - p) * 100),
    topFactor: contributions[0].feature,
    advice: risk === "high" ? `Schedule service soon - ${contributions[0].feature.replace(/_/g, " ")} is the main driver.`
      : risk === "medium" ? "Watch this device; readings are drifting from normal." : "Operating normally.",
  };
}

function init() {
  const file = path.join(__dirname, "../../../dataset/maintenance_data.csv");
  const alt = path.join(__dirname, "../../dataset/maintenance_data.csv"); // docker layout
  const f = fs.existsSync(file) ? file : alt;
  if (!fs.existsSync(f)) return console.warn("[ai] dataset missing - maintenance model untrained");
  const m = train(loadCSV(f));
  console.log(`[ai] maintenance model trained - holdout accuracy ${(m.accuracy * 100).toFixed(1)}%`);
}
module.exports = { init, train, predict, model, FEATURES, loadCSV };
