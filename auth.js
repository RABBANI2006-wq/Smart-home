const jwt = require("jsonwebtoken");
const SECRET = () => process.env.JWT_SECRET || "dev-secret";
const sign = (user) => jwt.sign({ id: user._id, name: user.name }, SECRET(), { expiresIn: "7d" });
const verify = (token) => jwt.verify(token, SECRET());
const protect = (req, res, next) => {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Sign in to continue." });
  try { req.user = verify(token); next(); }
  catch { res.status(401).json({ message: "Session expired. Sign in again." }); }
};
module.exports = { sign, verify, protect };
