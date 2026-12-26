const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'fixit_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
});

pool.on('error', (err) => {
  console.error('Erreur inattendue sur le pool PostgreSQL :', err);
});

pool
  .query('SELECT NOW()')
  .then((res) => {
    console.log('Connecté à la base de données PostgreSQL :', res.rows[0].now);
  })
  .catch((err) => {
    console.error('Échec de connexion à PostgreSQL :', err.message);
  });

module.exports = pool;