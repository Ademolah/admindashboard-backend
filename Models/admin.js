const mongoose = require('mongoose');
const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  name: { type: String, default: 'Super Admin' },
}, { timestamps: true });


module.exports = mongoose.model('Admin', adminSchema);