const express = require('express');
// bcrypt for password hashing
const bcrypt = require('bcryptjs');
// jwt for token generation
const jwt = require('jsonwebtoken');
// nodemailer for sending reset emails
const nodemailer = require('nodemailer');
// crypto for generating reset tokens
const crypto = require('crypto');
// User model for database interactions
const { Sequelize } = require('sequelize'); // Import Sequelize for Op usage
const User = require('../models/user');
// Express router for auth routes
const router = express.Router();

// Register endpoint: Creates new user with hashed password
router.post('/register', async (req, res) => {
  const { email, password } = req.body; // Extract email and password from request body
  const hashed = await bcrypt.hash(password, 10); // Hash password with salt rounds 10
  try {
    const user = await User.create({ email, password: hashed }); // Create user in DB
    res.status(201).json({ message: 'User created' }); // Success response
  } catch (err) {
    res.status(400).json({ error: 'Email exists' }); // Error if email already taken
  }
});

// Login endpoint: Authenticates user and returns JWT token
router.post('/login', async (req, res) => {
  const { email, password } = req.body; // Extract credentials
  const user = await User.findOne({ where: { email } }); // Find user by email
  if (!user || !await bcrypt.compare(password, user.password)) { // Verify user exists and password matches
    return res.status(401).json({ error: 'Invalid credentials' }); // Unauthorized if invalid
  }
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET); // Generate JWT with user ID
  res.json({ user: { id: user.id, email, name: user.name, onboarded: user.onboarded }, token }); // Return user data and token
});

// OAuth login endpoint: Handles social login, creates user if not exists
router.post('/oauth-login', async (req, res) => {
  const { email, name } = req.body; // Extract from OAuth provider
  let user = await User.findOne({ where: { email } }); // Check if user exists
  if (!user) user = await User.create({ email, name }); // Create if new
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET); // Generate token
  res.json({ user: { id: user.id, email, name: user.name, onboarded: user.onboarded }, token }); // Return data
});

// Forgot password endpoint: Generates reset token and sends email
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body; // Extract email
  const user = await User.findOne({ where: { email } }); // Find user
  if (!user) return res.status(404).json({ error: 'User not found' }); // Not found error

  const token = crypto.randomBytes(16).toString('hex'); // Generate random hex token
  await User.update({ resetToken: token, resetExpires: Date.now() + 3600000 }, { where: { id: user.id } }); // Update user with token (expires in 1 hour)

  // Setup email transporter using Gmail (note: standard is createTransport, corrected from createTransporter)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  await transporter.sendMail({
    to: email,
    from: process.env.EMAIL_USER,
    subject: 'Reset Password',
    text: `Reset link: http://localhost:3000/reset-password?token=${token}`, // Email with reset link
  });
  res.json({ message: 'Reset email sent' }); // Confirmation
});

// Reset password endpoint: Validates token and updates password
router.post('/reset-password', async (req, res) => {
  const { token, newPassword } = req.body; // Extract token and new password
  const user = await User.findOne({ where: { resetToken: token, resetExpires: { [Sequelize.Op.gt]: Date.now() } } }); // Find valid token
  if (!user) return res.status(400).json({ error: 'Invalid/expired token' }); // Invalid if expired or wrong

  const hashed = await bcrypt.hash(newPassword, 10); // Hash new password
  await User.update({ password: hashed, resetToken: null, resetExpires: null }, { where: { id: user.id } }); // Update and clear token
  res.json({ message: 'Password reset' }); // Success
});

// Onboard endpoint: Updates user name and onboarded status using JWT
router.post('/onboard', async (req, res) => {
  const { name, token } = req.body; // Extract name and token
  const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify token
  await User.update({ name, onboarded: true }, { where: { id: decoded.id } }); // Update user
  res.json({ message: 'Onboarded' }); // Confirmation
});

module.exports = router;
