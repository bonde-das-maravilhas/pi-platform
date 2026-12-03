import { pool } from '../config/db.js';

const SELECT_COMMENT = `
  SELECT c.id, c.post_id, c.content, c.status, c.created_at, u.id AS user_id, u.name AS user_name
  FROM comments c
  INNER JOIN users u ON u.id = c.user_id
`;

function toComment(row) {
  return {
    id: row.id,
    postId: row.post_id,
    content: row.content,
    status: row.status,
    createdAt: row.created_at,
    userId: row.user_id,
    userName: row.user_name,
  };
}

export async function findByPostId(postId, viewerId = null) {
  const [rows] = await pool.query(
    `${SELECT_COMMENT}
     WHERE c.post_id = ? AND (c.status = 'verified' OR c.user_id = ?)
     ORDER BY c.created_at, c.id`,
    [postId, viewerId ?? 0]
  );

  return rows.map(toComment);
}

export async function findAll({ search }) {
  let sql = `${SELECT_COMMENT} WHERE 1=1`;
  const params = [];

  if (search) {
    sql += ' AND (c.content LIKE ? OR u.name LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += ' ORDER BY c.created_at DESC, c.id DESC';

  const [rows] = await pool.query(sql, params);
  return rows.map(toComment);
}

export async function create({ postId, userId, content }) {
  const [result] = await pool.query(
    'INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)',
    [postId, userId, content]
  );

  return result.insertId;
}

export async function updateContent(id, content) {
  const [result] = await pool.query('UPDATE comments SET content = ? WHERE id = ?', [content, id]);
  if (result.affectedRows > 0) {
    return true;
  }

  const [rows] = await pool.query('SELECT id FROM comments WHERE id = ?', [id]);
  return rows.length > 0;
}

export async function markAsVerified(id) {
  const [result] = await pool.query(
    "UPDATE comments SET status = 'verified' WHERE id = ?",
    [id]
  );

  return result.affectedRows > 0;
}

export async function remove(id) {
  const [result] = await pool.query('DELETE FROM comments WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

export async function countPending() {
  const [[row]] = await pool.query(
    "SELECT COUNT(*) AS total FROM comments WHERE status = 'pending'"
  );

  return row.total;
}
