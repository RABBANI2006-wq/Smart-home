// Needs a running MongoDB. Uses MONGO_URI_TEST or mongodb://127.0.0.1:27017/aurahome_test
process.env.NODE_ENV = "test";
process.env.JWT_SECRET = "test-secret";
const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../../src/app");
const maintenance = require("../../src/services/maintenanceModel");
const energy = require("../../src/services/energy");

const URI = process.env.MONGO_URI_TEST || "mongodb://127.0.0.1:27017/aurahome_test";
const user = { name: "Anita Rao", email: `anita${Date.now()}@home.io`, password: "Smart#Home1" };
let token;

beforeAll(async () => {
  await mongoose.connect(URI, { serverSelectionTimeoutMS: 5000 });
  await mongoose.connection.dropDatabase();
  maintenance.init(); energy.init();
});
afterAll(async () => { await mongoose.connection.dropDatabase(); await mongoose.disconnect(); });

describe("health", () => {
  test("reports database connected", async () => {
    const r = await request(app).get("/api/health");
    expect(r.status).toBe(200); expect(r.body.db).toBe("connected");
  });
});
describe("auth", () => {
  test("rejects invalid input with field errors (regex validation)", async () => {
    const r = await request(app).post("/api/auth/register").send({ name: "1", email: "bad", password: "x" });
    expect(r.status).toBe(422); expect(Object.keys(r.body.errors)).toEqual(expect.arrayContaining(["name", "email", "password"]));
  });
  test("registers, hashes password and seeds devices", async () => {
    const r = await request(app).post("/api/auth/register").send(user);
    expect(r.status).toBe(201); expect(r.body.token).toBeTruthy(); token = r.body.token;
    const d = await request(app).get("/api/devices").set("Authorization", `Bearer ${token}`);
    expect(d.body.length).toBe(9);
  });
  test("blocks duplicate email", async () => { expect((await request(app).post("/api/auth/register").send(user)).status).toBe(409); });
  test("login works and wrong password fails", async () => {
    expect((await request(app).post("/api/auth/login").send({ email: user.email, password: user.password })).status).toBe(200);
    expect((await request(app).post("/api/auth/login").send({ email: user.email, password: "Wrong#Pass9" })).status).toBe(401);
  });
});
describe("devices", () => {
  test("requires auth", async () => { expect((await request(app).get("/api/devices")).status).toBe(401); });
  test("toggle, add and delete", async () => {
    const auth = { Authorization: `Bearer ${token}` };
    const list = (await request(app).get("/api/devices").set(auth)).body;
    const lamp = list.find((d) => d.name === "Kitchen Lights");
    const p = await request(app).patch(`/api/devices/${lamp._id}`).set(auth).send({ on: true, value: 80 });
    expect(p.body.state).toMatchObject({ on: true, value: 80 });
    const bad = await request(app).post("/api/devices").set(auth).send({ name: "<script>", room: "Hall", type: "light" });
    expect(bad.status).toBe(422);
    const add = await request(app).post("/api/devices").set(auth).send({ name: "Hall Lamp", room: "Hall", type: "light", powerW: 12 });
    expect(add.status).toBe(201);
    expect((await request(app).delete(`/api/devices/${add.body._id}`).set(auth)).status).toBe(200);
  });
});
describe("AI", () => {
  const auth = () => ({ Authorization: `Bearer ${token}` });
  test("maintenance returns ranked risk items and model metrics", async () => {
    const r = await request(app).get("/api/ai/maintenance").set(auth());
    expect(r.status).toBe(200); expect(r.body.items.length).toBe(9); expect(r.body.model.accuracy).toBeGreaterThan(0.8);
  });
  test("energy forecast has 24 points", async () => { expect((await request(app).get("/api/ai/energy").set(auth())).body.series).toHaveLength(24); });
  test("chatbot executes a device command in the database", async () => {
    const r = await request(app).post("/api/ai/chat").set(auth()).send({ message: "turn off ceiling lights" });
    expect(r.body.intent).toBe("control");
    const d = (await request(app).get("/api/devices").set(auth())).body.find((x) => x.name === "Ceiling Lights");
    expect(d.state.on).toBe(false);
  });
});
