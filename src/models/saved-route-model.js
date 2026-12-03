import { pool } from '../config/db.js';

export async function exists(userId, originStationId, destinationStationId) {
  const [rows] = await pool.query(
    `SELECT id FROM saved_routes
     WHERE user_id = ? AND origin_station_id = ? AND destination_station_id = ?
     LIMIT 1`,
    [userId, originStationId, destinationStationId]
  );
  return rows.length > 0;
}

export async function create(userId, originStationId, destinationStationId) {
  const [result] = await pool.query(
    'INSERT INTO saved_routes (user_id, origin_station_id, destination_station_id) VALUES (?, ?, ?)',
    [userId, originStationId, destinationStationId]
  );
  return result.insertId;
}

export async function findByUserId(userId) {
  const [rows] = await pool.query(
    `SELECT r.id, r.created_at, o.id AS origin_id, o.name AS origin_name,
            d.id AS destination_id, d.name AS destination_name
     FROM saved_routes r
     INNER JOIN stations o ON o.id = r.origin_station_id
     INNER JOIN stations d ON d.id = r.destination_station_id
     WHERE r.user_id = ? ORDER BY r.created_at DESC, r.id DESC`,
    [userId]
  );
  return rows;
}

export async function remove(userId, routeId) {
  await pool.query('DELETE FROM saved_routes WHERE id = ? AND user_id = ?', [routeId, userId]);
}
