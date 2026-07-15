// routes/projects.js
const express = require("express");
const pool = require("../db/pool");
const { requireAdmin } = require("../middleware/auth");
const router = express.Router();

// GET /api/projects -> misokatra ho an'ny rehetra
router.get("/", async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM projects ORDER BY order_index ASC, created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-pakana ny projects." });
  }
});

// GET /api/projects/:id
router.get("/:id", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM projects WHERE id = $1", [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: "Tsy hita ilay projet." });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana." });
  }
});

// POST /api/projects -> admin ihany
router.post("/", requireAdmin, async (req, res) => {
  const {
    title,
    description = "",
    technologies = "",
    image_url = "",
    video_url = "",
    demo_url = "",
    github_url = "",
    order_index = 0,
  } = req.body || {};

  if (!title) return res.status(400).json({ error: "Ilaina ny anaran'ny projet (title)." });

  try {
    const { rows } = await pool.query(
      `INSERT INTO projects (title, description, technologies, image_url, video_url, demo_url, github_url, order_index)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [title, description, technologies, image_url, video_url, demo_url, github_url, order_index]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-panamboarana ny projet." });
  }
});

// PUT /api/projects/:id -> admin ihany
router.put("/:id", requireAdmin, async (req, res) => {
  const {
    title,
    description,
    technologies,
    image_url,
    video_url,
    demo_url,
    github_url,
    order_index,
  } = req.body || {};

  try {
    const { rows } = await pool.query(
      `UPDATE projects SET
        title = COALESCE($1, title),
        description = COALESCE($2, description),
        technologies = COALESCE($3, technologies),
        image_url = COALESCE($4, image_url),
        video_url = COALESCE($5, video_url),
        demo_url = COALESCE($6, demo_url),
        github_url = COALESCE($7, github_url),
        order_index = COALESCE($8, order_index)
       WHERE id = $9
       RETURNING *`,
      [title, description, technologies, image_url, video_url, demo_url, github_url, order_index, req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ error: "Tsy hita ilay projet." });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-panovana ny projet." });
  }
});

// DELETE /api/projects/:id -> admin ihany
router.delete("/:id", requireAdmin, async (req, res) => {
  try {
    const { rows } = await pool.query("DELETE FROM projects WHERE id = $1 RETURNING id", [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: "Tsy hita ilay projet." });
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Nisy olana teo am-pamafana ny projet." });
  }
});

module.exports = router;
