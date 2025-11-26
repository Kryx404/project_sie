require('dotenv').config();
const pool = require('../src/lib/db.js');

async function testConnection() {
  console.log('Mencoba koneksi ke:', {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    database: process.env.DB_NAME
  });
  
  try {
    const connection = await pool.getConnection();
    console.log('✅ Berhasil terhubung ke database MySQL!');
    
    // Test query sederhana
    const [rows] = await connection.query('SELECT 1 + 1 AS result');
    console.log('✅ Test query berhasil:', rows[0]);
    
    connection.release();
    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('❌ Gagal terhubung ke database:');
    console.error('Error code:', error.code);
    console.error('Error message:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
}

testConnection();
