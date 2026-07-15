// routes/profile.js
const express = require("express");
const pool = require("../db/pool");
const { requireAdmin } = require("../middleware/auth");
const router = express.Router();

// GET /api/profile -> misokatra ho an'ny rehetra (mamaky ny mombamomba + rohin'ny CV)
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM profile ORDER BY id LIMIT 1");
    res.json(rows[0] || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-pakana ny profile." });
  }
});

// PUT /api/profile -> admin ihany no afaka manova
router.put("/", requireAdmin, async (req, res) => {
  const {
    full_name,
    title,
    bio,
    email,
    phone,
    location,
    photo_url,
    cv_url,
    github_url,
    linkedin_url,
  } = req.body || {};

  try {
    const { rows: existing } = await pool.query("SELECT id FROM profile ORDER BY id LIMIT 1");

    if (existing.length === 0) {
      const { rows } = await pool.query(
        `INSERT INTO profile (full_name, title, bio, email, phone, location, photo_url, cv_url, github_url, linkedin_url)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
        [full_name, title, bio, email, phone, location, photo_url, cv_url, github_url, linkedin_url]
      );
      return res.json(rows[0]);
    }

    const { rows } = await pool.query(
      `UPDATE profile SET
        full_name = COALESCE($1, full_name),
        title = COALESCE($2, title),
        bio = COALESCE($3, bio),
        email = COALESCE($4, email),
        phone = COALESCE($5, phone),
        location = COALESCE($6, location),
        photo_url = COALESCE($7, photo_url),
        cv_url = COALESCE($8, cv_url),
        github_url = COALESCE($9, github_url),
        linkedin_url = COALESCE($10, linkedin_url),
        updated_at = now()
       WHERE id = $11
       RETURNING *`,
      [full_name, title, bio, email, phone, location, photo_url, cv_url, github_url, linkedin_url, existing[0].id]
    );
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-panovana ny profile." });
  }
});

module.exports = router;
