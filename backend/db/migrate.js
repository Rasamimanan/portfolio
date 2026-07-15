// db/migrate.js
// Mampandeha ny schema.sql amin'ny Neon database.
// Ampiasao amin'ny: npm run migrate
const fs = require("fs");
const path = require("path");
const pool = require("./pool");

async function migrate() {
  const sql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  try {
    await pool.query(sql);
    console.log("✅ Vita soa aman-tsara ny migration (tables voaforona).");
  } catch (err) {
    console.error("❌ Nisy olana teo am-panaovana ny migration:", err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

migrate();
