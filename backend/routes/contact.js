// routes/contact.js
const express = require("express");
const pool = require("../db/pool");
const { requireAdmin } = require("../middleware/auth");
const router = express.Router();

// POST /api/contact -> misokatra ho an'ny rehetra (formulaire contact eo amin'ny site)
router.post("/", async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Feno daholo ny anarana, email ary hafatra." });
  }

  try {
    await pool.query(
      "INSERT INTO messages (name, email, message) VALUES ($1,$2,$3)",
      [name, email, message]
    );
    res.status(201).json({ success: true, message: "Voaray ny hafatrao. Misaotra!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-pandefasana ny hafatra." });
  }
});

// GET /api/contact -> admin ihany, mamaky ny hafatra rehetra voaray
router.get("/", requireAdmin, async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM messages ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-pakana ny hafatra." });
  }
});

module.exports = router;
