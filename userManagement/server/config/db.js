const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

const createUsersTable = async () => {
  // Bootstrap schema automatically so first run is ready without manual SQL.
  const query = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
};

const initializeDatabase = async () => {
  // Verify DB connectivity before booting the HTTP server.
  await pool.query("SELECT 1");
  await createUsersTable();
};

module.exports = {
  pool,
  initializeDatabase,
};
