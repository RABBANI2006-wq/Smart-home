jest.mock("../src/models/Device", () => ({ find: jest.fn() }));
const { parseIntent } = require("../src/services/chatbot");
const mk = (name, type, room, on = true) => ({ _id: name, name, type, room, state: { on, value: 50 }, powerW: 30, health: 90, telemetry: {}, save: jest.fn() });
test("turns off kitchen lights by voice command", async () => {
  const devs = [mk("Kitchen Lights", "light", "Kitchen"), mk("Ceiling Lights", "light", "Living Room")];
  const r = await parseIntent("turn off kitchen lights", devs);
  expect(r.intent).toBe("control"); expect(devs[0].state.on).toBe(false); expect(devs[1].state.on).toBe(true);
});
test("energy question returns forecast", async () => { const r = await parseIntent("how much energy will I use", [mk("A", "light", "Kitchen")]); expect(r.intent).toBe("energy"); });
