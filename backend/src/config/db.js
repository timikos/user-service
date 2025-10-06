const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'postgres-db',
  database: 'postgres',
  password: '1313',
  port: '5432',
});

module.exports = pool;