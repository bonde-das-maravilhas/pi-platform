import { pool } from '../config/db.js';

// Os números do Dashboard. Cada função faz um COUNT (aula 08).
export async function countUsers() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS total FROM users');
  return row.total;
}

export async function countAlerts() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS total FROM alerts');
  return row.total;
}

export async function countPosts() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS total FROM posts');
  return row.total;
}

export async function countReports() {
  const [[row]] = await pool.query('SELECT COUNT(*) AS total FROM reports');
  return row.total;
}
