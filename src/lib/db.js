const mysql = require('mysql2/promise');

// Buat connection pool untuk efisiensi
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'db',
  port: parseInt(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Fungsi helper untuk query
async function query(sql, params) {
  const [results] = await pool.execute(sql, params);
  return results;
}

module.exports = pool;
module.exports.query = query;
