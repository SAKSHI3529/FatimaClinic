import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { getDB } from '../utils/storage.js';

export const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required."
    });
  }

  const db = getDB();
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());

  // In test/demo environment, allow login with password 'admin123' or 'password'
  if (!user || (password !== 'admin123' && password !== 'password')) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password credentials."
    });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name, role: user.role },
    config.jwtSecret,
    { expiresIn: '24h' }
  );

  return res.json({
    success: true,
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
};

export const getMe = (req, res) => {
  return res.json({
    success: true,
    user: req.user
  });
};
