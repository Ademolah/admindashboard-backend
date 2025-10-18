const bcrypt = require('bcrypt');
const Admin = require('../Models/admin');
module.exports = async function createDefaultAdmin() {
  try {
    const email = process.env.ADMIN_DEFAULT_EMAIL || 'adeakinyemi129@gmail.com';
    const pw = process.env.ADMIN_DEFAULT_PASSWORD || 'charles';
    let admin = await Admin.findOne({ email });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(pw, salt);
      admin = await Admin.create({ email, passwordHash: hash, name: 'Primary Admin' });
      console.log(`Default admin created: ${email}`);
    } else {
      console.log('Default admin exists');
    }
  } catch (err) {
    console.error('createDefaultAdmin error', err);
  }
};


