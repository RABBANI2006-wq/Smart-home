const { rules } = require("../src/utils/validators");
describe("regex validators", () => {
  test("email", () => { expect(rules.email("a.b@home.io")).toBe(true); expect(rules.email("bad@")).toBe(false); });
  test("password strength", () => { expect(rules.password("Smart#Home1")).toBe(true); expect(rules.password("weakpass")).toBe(false); });
  test("name", () => { expect(rules.name("Anita Rao")).toBe(true); expect(rules.name("1x")).toBe(false); });
  test("device name & room", () => { expect(rules.deviceName("Hall Lamp 2")).toBe(true); expect(rules.deviceName("<script>")).toBe(false); expect(rules.room("Kitchen")).toBe(true); });
  test("mac & ipv4", () => { expect(rules.mac("AA:BB:CC:11:22:33")).toBe(true); expect(rules.ipv4("192.168.1.20")).toBe(true); expect(rules.ipv4("999.1.1.1")).toBe(false); });
});
