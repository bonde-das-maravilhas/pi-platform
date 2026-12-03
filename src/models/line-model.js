import { pool } from '../config/db.js';

const SELECT_LINE = 'SELECT id, line_number, name, color FROM metro_lines';


function toLine(row) {
  return {
    id: row.id,
    line: row.name.charAt(0).toLocaleUpperCase('pt-BR') + row.name.slice(1),
    lineNumber: row.line_number,
    color: row.color,
  };
}

export async function findAll({ search }) {
  let sql = `${SELECT_LINE} WHERE 1=1`;
  const params = [];

  if (search) {
    const term = search.trim();
    const numberTerm = term.match(/\d+/)?.[0] ?? term;
    sql += ' AND (name LIKE ? OR CAST(line_number AS CHAR) LIKE ?)';
    params.push(`%${term}%`, `%${numberTerm}%`);
  }

  sql += ' ORDER BY line_number';

  const [rows] = await pool.query(sql, params);
  return rows.map(toLine);
}

export async function findByNumber(number) {
  const [rows] = await pool.query(
    `SELECT l.id, l.line_number, l.name, l.color,
            (SELECT a.severity
             FROM alerts a
             WHERE a.metro_line_id = l.id
             ORDER BY a.created_at DESC, a.id DESC
             LIMIT 1) AS status
     FROM metro_lines l
     WHERE l.line_number = ?`,
    [number]
  );

  if (!rows[0]) {
    return undefined;
  }

  const [stations] = await pool.query(
    `SELECT s.name, ls.stop_order,
            (SELECT COUNT(*)
             FROM line_stations interchange
             WHERE interchange.station_id = s.id) AS interchange_count,
            (SELECT GROUP_CONCAT(DISTINCT other_line.line_number ORDER BY other_line.line_number)
             FROM line_stations interchange
             INNER JOIN metro_lines other_line ON other_line.id = interchange.metro_line_id
             WHERE interchange.station_id = s.id
               AND interchange.metro_line_id <> ls.metro_line_id) AS connected_lines
     FROM line_stations ls
     INNER JOIN stations s ON s.id = ls.station_id
     WHERE ls.metro_line_id = ?
     ORDER BY ls.stop_order`,
    [rows[0].id]
  );

  return {
    ...toLine(rows[0]),
    status: rows[0].status ?? 'normal',
    stations: stations.map((station) => ({
      name: station.name,
      order: station.stop_order,
      isInterchange: Number(station.interchange_count) > 1,
      connectedLines: station.connected_lines
        ? station.connected_lines.split(',').map(Number)
        : [],
    })),
  };
}



export async function updateStatus(id, status) {
  const [rows] = await pool.query(
    `SELECT l.id, a.severity
     FROM metro_lines l
     LEFT JOIN alerts a ON a.metro_line_id = l.id
     WHERE l.id = ?
     ORDER BY a.created_at DESC, a.id DESC`,
    [id]
  );

  
  if (rows.length === 0) {
    return false;
  }

  
  if ((rows[0].severity ?? 'normal') === status) {
    return true;
  }

  const [result] = await pool.query(
    `INSERT INTO alerts (metro_line_id, severity, description)
     VALUES (?, ?, 'Status definido pelo administrador no painel')`,
    [id, status]
  );

  return result.affectedRows > 0;
}




export async function findAllWithStatus() {
  
  
  const [rows] = await pool.query(
    `SELECT l.id, l.line_number, l.name, l.color, a.severity
     FROM metro_lines l
     LEFT JOIN alerts a ON a.metro_line_id = l.id
     ORDER BY l.line_number, a.created_at DESC, a.id DESC`
  );

  const lines = [];
  let lastLineId = null;

  for (const row of rows) {
    
    if (row.id !== lastLineId) {
      lines.push({ ...toLine(row), status: row.severity ?? 'normal' });
      lastLineId = row.id;
    }
  }

  return lines;
}
