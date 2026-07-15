// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");
const projectsRoutes = require("./routes/projects");
const contactRoutes = require("./routes/contact");

const app = express();

app.use(cors()); // misokatra amin'ny domaine rehetra, azo ferana raha ilaina (jereo README)
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Portfolio API miasa tsara." });
});
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/contact", contactRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ error: "Tsy hita ilay route." });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend miasa amin'ny port ${PORT}`);
});
