import { pool } from './src/config/db.js';

const [lines] = await pool.query(
  'SELECT id, line_number, name, color FROM metro_lines ORDER BY line_number'
);
console.log(lines);

const [[count]] = await pool.query('SELECT COUNT(*) AS total FROM metro_lines');
console.log('Total de linhas:', count.total);

const [[users]] = await pool.query('SELECT COUNT(*) AS total FROM users');
console.log('Total de usuários:', users.total);


await pool.end();
