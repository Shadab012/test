/* app.js */
require("dotenv").config();
const express = require("express");
const { Pool } = require("pg");

const app = express();

// Middleware
app.use(express.json());

// Config
const PORT = process.env.PORT || 3000;
const POSTGRES_URL =
  process.env.DATABASE_URL || "postgres://user:pass@localhost:5432/dbname";

// PostgreSQL setup
const pool = new Pool({
  connectionString: POSTGRES_URL,
});

async function connectDB() {
  try {
    const client = await pool.connect();
    console.log("✅ PostgreSQL connected successfully.");
    client.release();
  } catch (error) {
    console.error("❌ Failed to connect to PostgreSQL:", error);
    process.exit(1);
  }
}

// Example route
app.get("/", (req, res) => {
  res.send("Hello World! Server is running.");
});

// Start server
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();

module.exports = app;
