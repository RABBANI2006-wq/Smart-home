const m = require("../src/services/maintenanceModel");
const energy = require("../src/services/energy");
beforeAll(() => { m.init(); energy.init(); });
describe("AI models", () => {
  test("maintenance model trains with solid holdout accuracy", () => { expect(m.model.metrics.accuracy).toBeGreaterThan(0.8); });
  test("worn device scores higher risk than healthy device", () => {
    const worn = m.predict({ runtime_hours: 8500, temperature_c: 72, vibration_mm_s: 4.2, current_a: 8.5, error_count: 7 });
    const fine = m.predict({ runtime_hours: 300, temperature_c: 38, vibration_mm_s: 0.8, current_a: 4, error_count: 0 });
    expect(worn.probability).toBeGreaterThan(fine.probability);
    expect(worn.risk).toBe("high"); expect(fine.risk).toBe("low");
  });
  test("energy forecast returns 24 hourly points", () => { const f = energy.forecast(1200); expect(f).toHaveLength(24); expect(f[0].kwh).toBeGreaterThan(0); });
});
