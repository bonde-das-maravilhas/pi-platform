import { pool } from '../config/db.js';

const SELECT_REPORT = `
  SELECT r.id, r.subject, r.message, r.status, r.created_at, u.id AS user_id, u.name AS user_name
  FROM reports r
  INNER JOIN users u ON u.id = r.user_id
`;

function toReport(row) {
  return {
    id: row.id,
    subject: row.subject,
    message: row.message,
    status: row.status,
    createdAt: row.created_at,
    userId: row.user_id,
    userName: row.user_name,
  };
}

export async function findAll() {
  const [rows] = await pool.query(`${SELECT_REPORT} ORDER BY r.created_at DESC, r.id DESC`);
  return rows.map(toReport);
}


export async function findRecent(limit) {
  const reports = await findAll();
  return reports.slice(0, limit);
}

export async function markAsClosed(id) {
  const [result] = await pool.query(
    "UPDATE reports SET status = 'closed' WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

export async function remove(id) {
  const [result] = await pool.query('DELETE FROM reports WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
