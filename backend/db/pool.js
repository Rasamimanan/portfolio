// db/pool.js
// Mampifandray amin'ny Neon Postgres database.
// DATABASE_URL dia avy amin'ny Neon dashboard (Connection string).
require("dotenv").config();
const { Pool } = require("pg");

if (!process.env.DATABASE_URL) {
  console.warn(
    "[ATTENTION] Tsy hita ny DATABASE_URL. Ataovy ao amin'ny .env (jereo .env.example) na ao amin'ny environment variables ao Render."
  );
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }, // ilaina amin'ny Neon
});

module.exports = pool;
