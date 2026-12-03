import { pool } from '../config/db.js';



export async function findAllWithLines() {
  const [rows] = await pool.query(
    `SELECT f.user_id, l.id AS line_id, l.line_number, l.name, l.color
     FROM favorite_lines f
     INNER JOIN metro_lines l ON l.id = f.metro_line_id
     ORDER BY l.line_number`
  );

  return rows.map((row) => ({
    userId: row.user_id,
    lineId: row.line_id,
    lineNumber: row.line_number,
    name: row.name,
    color: row.color,
  }));
}

export async function findLineIdsByUser(userId) {
  const [rows] = await pool.query(
    'SELECT metro_line_id FROM favorite_lines WHERE user_id = ?',
    [userId]
  );

  return rows.map((row) => row.metro_line_id);
}


export async function replaceForUser(userId, lineIds) {
  await pool.query('DELETE FROM favorite_lines WHERE user_id = ?', [userId]);

  if (lineIds.length === 0) {
    return;
  }

  
  const placeholders = lineIds.map(() => '(?, ?)').join(', ');
  const params = [];

  for (const lineId of lineIds) {
    params.push(userId, lineId);
  }

  await pool.query(
    `INSERT INTO favorite_lines (user_id, metro_line_id) VALUES ${placeholders}`,
    params
  );
}
