const mysql = require('mysql2');

// Create a connection pool using the credentials from the .env file
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// Test the connection
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Error connecting to MySQL database:', err.stack);
        return;
    }
    console.log('Successfully connected to MySQL database as ID ' + connection.threadId);
    connection.release(); // Release the connection back to the pool
});

// Export the promise-based interface of the pool for async/await usage
module.exports = pool.promise();