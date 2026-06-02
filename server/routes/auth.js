const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Mock users database
let users = [];
let userIdCounter = 1;

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'Të gjitha fushat janë të detyrueshme' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Fjalëkalimet nuk përputhen' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Fjalëkalimi duhet të ketë të paktën 6 karaktere' });
    }

    const userExists = users.find(u => u.email === email);
    if (userExists) {
      return res.status(400).json({ error: 'Email-i është tashmë i regjistruar' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = {
      id: userIdCounter++,
      name,
      email,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.push(newUser);

    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email, name: newUser.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Përdoruesi u regjistrua me sukses',
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email dhe fjalëkalimi janë të detyrueshëm' });
    }

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(401).json({ error: 'Kredencialet janë të pasakta' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Kredencialet janë të pasakta' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Hyrja u krye me sukses',
      token,
      user: { id: user.id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ME
router.get('/me', authMiddleware, (req, res) => {
  const user = users.find(u => u.id == req.userId);
  if (!user) {
    return res.status(404).json({ error: 'Përdoruesi nuk u gjet' });
  }
  res.json({
    user: { id: user.id, name: user.name, email: user.email }
  });
});

module.exports = router;
