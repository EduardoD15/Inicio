const mysql = require('mysql2/promise');

// Singleton: una sola instancia del pool en toda la app (principio SOLID - S)
class Database {
  constructor() {
    this.pool = null;
  }

  getPool() {
    if (!this.pool) {
      this.pool = mysql.createPool({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        timezone: 'Z',
      });
    }
    return this.pool;
  }

  async query(sql, params) {
    const pool = this.getPool();
    const [rows] = await pool.execute(sql, params);
    return rows;
  }

  async testConnection() {
    const pool = this.getPool();
    const conn = await pool.getConnection();
    conn.release();
    return true;
  }
}

// Exportamos la instancia única (Singleton)
module.exports = new Database();
