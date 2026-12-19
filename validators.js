// Central regex validation (mirrored on the client in client/src/utils/validators.js)
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,64}$/;
const NAME = /^[A-Za-z][A-Za-z '.-]{1,39}$/;
const DEVICE_NAME = /^[A-Za-z0-9][A-Za-z0-9 _'-]{1,39}$/;
const ROOM = /^[A-Za-z][A-Za-z ]{1,29}$/;
const MAC = /^([0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}$/;
const IPV4 = /^((25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(25[0-5]|2[0-4]\d|1?\d?\d)$/;

const rules = {
  email: (v) => EMAIL.test(v || ""),
  password: (v) => PASSWORD.test(v || ""),
  name: (v) => NAME.test(v || ""),
  deviceName: (v) => DEVICE_NAME.test(v || ""),
  room: (v) => ROOM.test(v || ""),
  mac: (v) => MAC.test(v || ""),
  ipv4: (v) => IPV4.test(v || ""),
};
const messages = {
  email: "Enter a valid email address.",
  password: "Use 8-64 characters with upper, lower, number and symbol.",
  name: "Name must be 2-40 letters (spaces, . ' - allowed).",
  deviceName: "Device name: 2-40 letters, numbers, spaces, - _ '.",
  room: "Room must be 2-30 letters.",
};
module.exports = { rules, messages, EMAIL, PASSWORD, NAME };
