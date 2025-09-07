import dotenv from 'dotenv';
import pkg from 'pg';
const { Pool } = pkg;

dotenv.config();

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

export async function ensureSchema() {
  const sql = `
  CREATE TABLE IF NOT EXISTS resumes (
    id SERIAL PRIMARY KEY,
    name TEXT,
    email TEXT,
    phone TEXT,
    linkedin TEXT,
    file_name TEXT,
    analysis JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  );
  `;
  await pool.query(sql);
}
