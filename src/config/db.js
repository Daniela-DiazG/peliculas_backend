const mysql = require('mysql2');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
});

const db = pool.promise();

// Verificar conexión
db.query('SELECT 1')
  .then(() => console.log('✅ Conectado a la base de datos correctamente'))
  .catch(err => console.error('❌ Error de conexión:', err.message));

module.exports = db;