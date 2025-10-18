const jwt = require('jsonwebtoken');

const Admin = require('../Models/admin');
module.exports = async function adminProtect(req, res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Not authorized' });
    const token = auth.split(' ')[1];
    const decoded = jwt.verify(token, process.env.ADMIN_JWT_SECRET);
    if (!decoded || !decoded.id) return res.status(401).json({ message: 'Invalid token' });
    const admin = await Admin.findById(decoded.id).select('-passwordHash');
    if (!admin) return res.status(401).json({ message: 'Admin not found' });
    req.admin = admin;
    next();
  } catch (err) {
    console.error('adminProtect error', err.message);
    return res.status(401).json({ message: 'Token verification failed' });
  }
};









