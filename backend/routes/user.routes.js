const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../config/mysql.config'); // Import our MySQL connection
const router = express.Router();

const saltRounds = 10; // The cost factor for hashing

// POST /api/users/register - User Registration
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    // Use parameterized query to prevent SQL injection
    const findUserQuery = 'SELECT * FROM users WHERE username = ?';
    const [users] = await db.query(findUserQuery, [username]);

    if (users.length > 0) {
      return res.status(409).json({ message: 'Username is already taken.' });
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Use parameterized query to insert new user
    const insertUserQuery = 'INSERT INTO users (username, password) VALUES (?, ?)';
    await db.query(insertUserQuery, [username, hashedPassword]);

    res.status(201).json({ message: 'User registered successfully!' });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'An error occurred during registration.' });
  }
});

// POST /api/users/login - User Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    const findUserQuery = 'SELECT * FROM users WHERE username = ?';
    const [users] = await db.query(findUserQuery, [username]);

    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid username or password.' });
    }

    // On successful login
    res.status(200).json({
      message: 'Login successful!',
      user: {
        id: user.id,
        username: user.username
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'An error occurred during login.' });
  }
});

module.exports = router;