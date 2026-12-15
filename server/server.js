const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'kindredstage_db',
  waitForConnections: true,
  connectionLimit: 10,
});

app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ status: 'Server and MySQL connected', db: rows[0].ok === 1 });
  } catch (err) {
    res.status(500).json({ status: 'DB connection failed', error: err.message });
  }
});
app.get('/api/contests', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, title, category, ai_prompt, status, created_at FROM contests ORDER BY id DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch contests', details: err.message });
  }
});

app.post('/api/contests', async (req, res) => {
  const { title, category, ai_prompt, status } = req.body;

  if (!title || !category || !ai_prompt) {
    return res.status(400).json({ error: 'title, category, and ai_prompt are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO contests (title, category, ai_prompt, status) VALUES (?, ?, ?, ?)',
      [title.trim(), category, ai_prompt.trim(), status || 'open']
    );

    const [created] = await pool.query(
      'SELECT id, title, category, ai_prompt, status, created_at FROM contests WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json(created[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create contest', details: err.message });
  }
});
app.get('/api/debates', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, topic, description, position_a, position_b, created_at FROM debates ORDER BY id DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch debates', details: err.message });
  }
});

app.post('/api/debates', async (req, res) => {
  const { topic, description, position_a, position_b } = req.body;

  if (!topic || !description || !position_a || !position_b) {
    return res
      .status(400)
      .json({ error: 'topic, description, position_a, and position_b are required' });
  }

  try {
    const [result] = await pool.query(
      'INSERT INTO debates (topic, description, position_a, position_b) VALUES (?, ?, ?, ?)',
      [topic.trim(), description.trim(), position_a.trim(), position_b.trim()]
    );

    const [created] = await pool.query(
      'SELECT id, topic, description, position_a, position_b, created_at FROM debates WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json(created[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create debate', details: err.message });
  }
});
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const normalizedEmail = email.trim().toLowerCase();

  try {
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [normalizedEmail]
    );

    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email is already registered' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await pool.query(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [name.trim(), normalizedEmail, passwordHash]
    );

    const user = {
      id: result.insertId,
      name: name.trim(),
      email: normalizedEmail,
    };

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'dev_secret_key',
      { expiresIn: '7d' }
    );

    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed', details: err.message });
  }
});
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, password_hash FROM users WHERE email = ? LIMIT 1',
      [email.trim().toLowerCase()]
    );

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = rows[0];
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || 'dev_secret_key',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Login failed', details: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`KindredStage server running on port ${PORT}`);
});