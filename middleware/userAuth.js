const jwt = require('jsonwebtoken');
const User = require('../Models/Users');


module.exports = async function userProtect(req, res, next) {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer '))
      return res.status(401).json({ message: 'Not authorized' });
    const token = auth.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded || !decoded.id)
      return res.status(401).json({ message: 'Invalid token' });
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ message: 'User not found' });
    req.user = user; // <--- THIS IS THE CRUCIAL PART
    next();
  } catch (err) {
    console.error('userProtect error', err.message);
    return res.status(401).json({ message: 'Token verification failed' });
  }
};


