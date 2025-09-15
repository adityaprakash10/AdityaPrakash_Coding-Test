// This line MUST be the first line of code to ensure all environment variables are loaded.
require('dotenv').config();

// --- Import Core Modules ---
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const mysql = require('mysql2/promise'); // Import the promise-based version of mysql2

// --- Initialize Express App ---
const app = express();
const port = 3000;

// --- Global Middleware ---
app.use(cors());
app.use(express.json());


/**
 * =================================================================================
 * ASYNCHRONOUS SERVER STARTUP FUNCTION
 * =================================================================================
 */
async function startServer() {
  try {
    // --- 1. AUTOMATED MYSQL DATABASE AND TABLE INITIALIZATION ---
    console.log('Initializing MySQL database...');
    const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

    const connection = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
    console.log(`Database '${DB_NAME}' is ready.`);
    await connection.end();

    const dbPool = require('./config/mysql.config');
    const createUserTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          username VARCHAR(255) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
    await dbPool.query(createUserTableQuery);
    console.log("Table 'users' is ready.");
    console.log('MySQL initialization complete.');


    // --- 2. MONGODB CONNECTION ---
    const mongoURI = 'mongodb://localhost:27017/productDB';
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Successfully connected to MongoDB.');


    // --- 3. API ROUTES (Load these AFTER DB connections are confirmed) ---
    app.get('/', (req, res) => {
      res.send('Welcome to the multi-database API! The server is running.');
    });

    // Route for Product CRUD operations (uses MongoDB)
    const productRouter = require('./routes/product.routes');
    app.use('/api/products', productRouter);

    // Route for User Authentication operations (uses MySQL)
    const userRouter = require('./routes/user.routes');
    app.use('/api/auth', userRouter);

    // Route for Order CRUD operations (uses MongoDB)
    const orderRouter = require('./routes/order.routes');
    app.use('/api/orders', orderRouter);


    // --- 4. START THE EXPRESS SERVER ---
    app.listen(port, () => {
      console.log(`Server is now running on http://localhost:${port}`);
    });

  } catch (error) {
    console.error('Failed to start the server:', error);
    process.exit(1); // Exit the process with an error code
  }
}

// --- Execute the Server Startup ---
startServer();