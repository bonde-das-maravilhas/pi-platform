import { pool } from '../config/db.js';


export function toUser(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    bio: row.bio ?? '',
    role: row.role,
    createdAt: row.created_at,
  };
}

export async function findAll({ search, sort }) {
  let sql = 'SELECT id, name, email, role, created_at FROM users WHERE 1=1';
  const params = [];

  if (search) {
    sql += ' AND (name LIKE ? OR email LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += sort === 'desc' ? ' ORDER BY name DESC' : ' ORDER BY name';

  const [rows] = await pool.query(sql, params);
  return rows.map(toUser);
}

export async function findById(id) {
  const [rows] = await pool.query(
    'SELECT id, name, email, bio, role, created_at FROM users WHERE id = ?',
    [id]
  );

  return rows[0] ? toUser(rows[0]) : undefined;
}

export async function findProfileStats(id) {
  const [[row]] = await pool.query(
    `SELECT
       (SELECT COUNT(*) FROM posts WHERE user_id = ?) AS posts,
       (SELECT COUNT(*) FROM posts WHERE user_id = ?) +
       (SELECT COUNT(*) FROM comments WHERE user_id = ?) AS contributions,
       (SELECT COUNT(*) FROM saved_routes WHERE user_id = ?) AS routes`,
    [id, id, id, id]
  );
  return { posts: Number(row.posts), routes: Number(row.routes), contributions: Number(row.contributions) };
}


export async function findCredentialsByEmail(email) {
  const [rows] = await pool.query(
    'SELECT id, password_hash, role FROM users WHERE email = ?',
    [email]
  );

  return rows[0]
    ? { id: rows[0].id, passwordHash: rows[0].password_hash, role: rows[0].role }
    : undefined;
}

export async function create({ name, email, passwordHash, role }) {
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [name, email, passwordHash, role]
  );

  return findById(result.insertId);
}

export async function update(id, { name, email, role }) {
  const [result] = await pool.query(
    'UPDATE users SET name = ?, email = ?, role = ? WHERE id = ?',
    [name, email, role, id]
  );

  return result.affectedRows > 0;
}

export async function updatePassword(id, passwordHash) {
  const [result] = await pool.query(
    'UPDATE users SET password_hash = ? WHERE id = ?',
    [passwordHash, id]
  );

  return result.affectedRows > 0;
}

export async function updateBio(id, bio) {
  const [result] = await pool.query('UPDATE users SET bio = ? WHERE id = ?', [bio, id]);
  return result.affectedRows > 0;
}



export async function remove(id) {
  const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
  return result.affectedRows > 0;
}



export async function countLinkedData(id) {
  const [[favorites]] = await pool.query(
    'SELECT COUNT(*) AS total FROM favorite_lines WHERE user_id = ?',
    [id]
  );
  const [[posts]] = await pool.query(
    'SELECT COUNT(*) AS total FROM posts WHERE user_id = ?',
    [id]
  );
  const [[attachments]] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM post_attachments pa
     INNER JOIN posts p ON p.id = pa.post_id
     WHERE p.user_id = ?`,
    [id]
  );
  const [[ownComments]] = await pool.query(
    'SELECT COUNT(*) AS total FROM comments WHERE user_id = ?',
    [id]
  );
  
  const [[onPosts]] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM comments c
     INNER JOIN posts p ON p.id = c.post_id
     WHERE p.user_id = ?`,
    [id]
  );
  
  const [[ownOnOwn]] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM comments c
     INNER JOIN posts p ON p.id = c.post_id
     WHERE c.user_id = ? AND p.user_id = ?`,
    [id, id]
  );
  const [[reports]] = await pool.query(
    'SELECT COUNT(*) AS total FROM reports WHERE user_id = ?',
    [id]
  );
  const [[sessions]] = await pool.query(
    'SELECT COUNT(*) AS total FROM sessions WHERE user_id = ?',
    [id]
  );

  return {
    favorites: favorites.total,
    posts: posts.total,
    attachments: attachments.total,
    comments: ownComments.total + onPosts.total - ownOnOwn.total,
    reports: reports.total,
    sessions: sessions.total,
  };
}
