const router = require("express").Router();
const Device = require("../models/Device");
const validate = require("../middleware/validate");
const { protect } = require("../middleware/auth");
router.use(protect);

router.get("/", async (req, res) => res.json(await Device.find({ owner: req.user.id }).sort("room name")));
router.post("/", validate({ name: "deviceName", room: "room" }), async (req, res) => {
  const { name, type, room, powerW } = req.body;
  try { res.status(201).json(await Device.create({ owner: req.user.id, name, type, room, powerW })); }
  catch (e) { res.status(422).json({ message: e.message }); }
});
router.patch("/:id", async (req, res) => {
  const d = await Device.findOne({ _id: req.params.id, owner: req.user.id });
  if (!d) return res.status(404).json({ message: "Device not found." });
  if (typeof req.body.on === "boolean") d.state.on = req.body.on;
  if (typeof req.body.value === "number") d.state.value = req.body.value;
  await d.save();
  req.app.get("io")?.to(String(req.user.id)).emit("device:update", d);
  res.json(d);
});
router.delete("/:id", async (req, res) => {
  const d = await Device.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
  if (!d) return res.status(404).json({ message: "Device not found." });
  res.json({ ok: true });
});
module.exports = router;
