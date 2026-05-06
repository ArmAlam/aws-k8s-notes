import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Pool } from "pg";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const port = process.env.PORT || 4000;

console.log("Connecting to database...", process.env.DATABASE_URL);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "notes-api" });
});

app.get("/notes", async (_req, res) => {
  const result = await pool.query("SELECT id, title, content, created_at FROM notes ORDER BY created_at DESC");

  res.json(result.rows);
});

app.post("/notes", async (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "title and content are required" });
  }

  const result = await pool.query("INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *", [title, content]);

  res.status(201).json(result.rows[0]);
});

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
