import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// Shape of the user we send back (never includes the password).
const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

// POST /api/auth/register  { name, email, password }
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }

    const exists = await User.findOne({ email: String(email).toLowerCase() });
    if (exists) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const user = await User.create({ name, email, password });

    return res.status(201).json({ token: signToken(user._id), user: publicUser(user) });
  } catch (error) {
    // Mongoose validation errors (bad email format, short password, ...)
    if (error.name === 'ValidationError') {
      const message = Object.values(error.errors).map((e) => e.message).join(', ');
      return res.status(400).json({ message });
    }
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/auth/login  { email, password }
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // password is hidden by default, so ask for it explicitly here
    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password');

    // Same message for "no such user" and "wrong password" so attackers can't tell which emails exist
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    console.log('User logged in:', user.email);
    return res.json({ token: signToken(user._id), user: publicUser(user) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/auth/me  (needs a valid token)
export const getMe = (req, res) => {
  res.json({ user: publicUser(req.user) });
};
