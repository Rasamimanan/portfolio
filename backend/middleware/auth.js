// middleware/auth.js
const jwt = require("jsonwebtoken");

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: "Ilaina ny fidirana (token tsy hita)." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (payload.role !== "admin") throw new Error("not admin");
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token tsy mety na efa lany fe-potoana." });
  }
}

module.exports = { requireAdmin };
