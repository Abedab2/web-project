// One reusable pool of connections to MySQL.
// The connection details come from the .env file (see .env.example), so the password isn't in the code.
const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'studywith',
  allowPublicKeyRetrieval: true, // lets mysql2 log in to MySQL 8 with a password (the connection is local, without SSL)
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true // return dates as text, for example '2026-11-10'
});

module.exports = pool.promise();
