const express = require('express');
const router = express.Router();
const Admin = require('../Models/admin');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
// POST /api/admin/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, admin.passwordHash);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.ADMIN_JWT_SECRET, { expiresIn: '7d' });


    
    res.status(200).json({message: "Login successful", token, admin: { id: admin._id, email: admin.email, name: admin.name } });
  } catch (err) {
    console.error('Admin login error', err);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;