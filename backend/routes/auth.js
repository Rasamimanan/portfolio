// routes/auth.js
const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

// POST /api/auth/login  { password }
// Ny password dia avy amin'ny ADMIN_PASSWORD ao amin'ny environment variables.
router.post("/login", (req, res) => {
  const { password } = req.body || {};

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Tsy mety ny mot de passe." });
  }

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET, {
    expiresIn: "12h",
  });

  res.json({ token });
});

module.exports = router;
