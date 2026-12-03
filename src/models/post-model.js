import { pool } from '../config/db.js';

const POST_SELECT = `
  SELECT p.id, p.user_id, p.metro_line_id, p.situation, p.content, p.created_at,
         u.name AS user_name, l.line_number, l.name AS line_name, l.color AS line_color,
         COALESCE((SELECT a.severity
                   FROM alerts a
                   WHERE a.metro_line_id = l.id
                   ORDER BY a.created_at DESC, a.id DESC
                   LIMIT 1), 'normal') AS network_status,
         (SELECT COUNT(*) FROM post_reactions r
          WHERE r.post_id = p.id AND r.reaction = 'like') AS likes,
         (SELECT COUNT(*) FROM post_reactions r
          WHERE r.post_id = p.id AND r.reaction = 'dislike') AS dislikes,
         (SELECT r.reaction FROM post_reactions r
          WHERE r.post_id = p.id AND r.user_id = ? LIMIT 1) AS user_reaction,
         (SELECT COUNT(*) FROM comments c
          WHERE c.post_id = p.id AND (c.status = 'verified' OR c.user_id = ?)) AS comment_count
  FROM posts p
  INNER JOIN users u ON u.id = p.user_id
  LEFT JOIN metro_lines l ON l.id = p.metro_line_id
`;

function toPost(row) {
  return {
    id: row.id,
    userId: row.user_id,
    userName: row.user_name,
    lineId: row.metro_line_id,
    lineNumber: row.line_number,
    lineName: row.line_name,
    lineColor: row.line_color,
    situation: row.situation,
    networkStatus: row.network_status,
    content: row.content,
    createdAt: row.created_at,
    likes: Number(row.likes),
    dislikes: Number(row.dislikes),
    userReaction: row.user_reaction ?? null,
    commentCount: Number(row.comment_count),
    attachments: [],
  };
}

async function addAttachments(posts) {
  if (!posts.length) {
    return posts;
  }

  const placeholders = posts.map(() => '?').join(', ');
  const [rows] = await pool.query(
    `SELECT id, post_id, media_type, file_path
     FROM post_attachments
     WHERE post_id IN (${placeholders})
     ORDER BY id`,
    posts.map((post) => post.id)
  );
  const byPostId = new Map(posts.map((post) => [post.id, post]));

  for (const row of rows) {
    byPostId.get(row.post_id)?.attachments.push({
      id: row.id,
      mediaType: row.media_type,
      filePath: row.file_path,
    });
  }

  return posts;
}

export async function findRecent(userId = null) {
  const viewerId = userId ?? 0;
  const [rows] = await pool.query(
    `${POST_SELECT}
     ORDER BY p.created_at DESC, p.id DESC
     LIMIT 20`,
    [viewerId, viewerId]
  );
  return addAttachments(rows.map(toPost));
}

export async function findByUserId(userId, viewerId = userId) {
  const resolvedViewerId = viewerId ?? 0;
  const [rows] = await pool.query(
    `${POST_SELECT}
     WHERE p.user_id = ?
     ORDER BY p.created_at DESC, p.id DESC`,
    [resolvedViewerId, resolvedViewerId, userId]
  );
  return addAttachments(rows.map(toPost));
}

export async function findForAdmin({ search = '' } = {}) {
  let sql = `${POST_SELECT} WHERE 1=1`;
  const params = [0, 0];
  if (search) {
    sql += ' AND (p.content LIKE ? OR u.name LIKE ? OR l.name LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  sql += ' ORDER BY p.created_at DESC, p.id DESC';

  const [rows] = await pool.query(sql, params);
  return addAttachments(rows.map(toPost));
}

export async function findById(id, userId = null) {
  const viewerId = userId ?? 0;
  const [rows] = await pool.query(
    `${POST_SELECT}
     WHERE p.id = ?
     LIMIT 1`,
    [viewerId, viewerId, id]
  );
  if (!rows[0]) {
    return undefined;
  }

  const [post] = await addAttachments([toPost(rows[0])]);
  return post;
}

export async function findLatest(userId = null) {
  const posts = await findRecent(userId);
  return posts[0];
}

export async function create({ userId, lineId, situation, content, attachments }) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [result] = await connection.query(
      'INSERT INTO posts (user_id, metro_line_id, situation, content) VALUES (?, ?, ?, ?)',
      [userId, lineId, situation, content]
    );

    for (const attachment of attachments) {
      await connection.query(
        'INSERT INTO post_attachments (post_id, media_type, file_path) VALUES (?, ?, ?)',
        [result.insertId, attachment.mediaType, attachment.filePath]
      );
    }

    await connection.commit();
    return result.insertId;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function updateContent(id, content) {
  const [result] = await pool.query('UPDATE posts SET content = ? WHERE id = ?', [content, id]);
  if (result.affectedRows > 0) {
    return true;
  }

  const [rows] = await pool.query('SELECT id FROM posts WHERE id = ?', [id]);
  return rows.length > 0;
}

export async function findAttachment(postId, attachmentId) {
  const [rows] = await pool.query(
    'SELECT file_path FROM post_attachments WHERE id = ? AND post_id = ?',
    [attachmentId, postId]
  );
  return rows[0]?.file_path;
}

export async function removeAttachment(postId, attachmentId) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [rows] = await connection.query(
      'SELECT file_path FROM post_attachments WHERE id = ? AND post_id = ? FOR UPDATE',
      [attachmentId, postId]
    );
    if (!rows[0]) {
      await connection.rollback();
      return undefined;
    }

    await connection.query(
      'DELETE FROM post_attachments WHERE id = ? AND post_id = ?',
      [attachmentId, postId]
    );
    await connection.commit();
    return rows[0].file_path;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

export async function toggleReaction({ postId, userId, reaction }) {
  const [rows] = await pool.query(
    'SELECT reaction FROM post_reactions WHERE post_id = ? AND user_id = ?',
    [postId, userId]
  );

  if (rows[0]?.reaction === reaction) {
    await pool.query('DELETE FROM post_reactions WHERE post_id = ? AND user_id = ?', [postId, userId]);
  } else {
    await pool.query(
      `INSERT INTO post_reactions (post_id, user_id, reaction)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE reaction = VALUES(reaction)`,
      [postId, userId, reaction]
    );
  }

  const [results] = await pool.query(
    `SELECT COUNT(CASE WHEN reaction = 'like' THEN 1 END) AS likes,
            COUNT(CASE WHEN reaction = 'dislike' THEN 1 END) AS dislikes,
            MAX(CASE WHEN user_id = ? THEN reaction END) AS user_reaction
     FROM post_reactions
     WHERE post_id = ?`,
    [userId, postId]
  );

  return {
    likes: Number(results[0].likes),
    dislikes: Number(results[0].dislikes),
    userReaction: results[0].user_reaction ?? null,
  };
}
