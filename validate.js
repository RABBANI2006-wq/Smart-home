const { rules, messages } = require("../utils/validators");
// validate({ email: "email", password: "password" }) -> 422 with field errors
module.exports = (schema) => (req, res, next) => {
  const errors = {};
  for (const [field, rule] of Object.entries(schema)) {
    const optional = rule.endsWith("?");
    const key = optional ? rule.slice(0, -1) : rule;
    const val = req.body[field];
    if (optional && (val === undefined || val === "")) continue;
    if (!rules[key](val)) errors[field] = messages[key] || `Invalid ${field}`;
  }
  if (Object.keys(errors).length) return res.status(422).json({ message: "Validation failed", errors });
  next();
};
