const mysql = require("mysql2");

const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "MySQL password",
  database: process.env.DB_NAME || "portfolio_db",
  ssl: process.env.DB_HOST ? { rejectUnauthorized: false } : undefined,
});

db.connect((err) => {
  if (err) {
    console.error("MySQL Connection Failed:", err.message);
  } else {
    console.log("Connected to MySQL ✓");
    db.query(`
      CREATE TABLE IF NOT EXISTS inquiries (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }
});

module.exports = db;
