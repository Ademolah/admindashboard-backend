const mongoose = require('mongoose');


// const logSchema = new mongoose.Schema({
//   message: { type: String, required: true },
//   level: { type: String, enum: ['info','warn','error'], default: 'info' },
//   meta: { type: mongoose.Schema.Types.Mixed, default: {},
//   userId: String,        // user's _id
//     email: String,         // user's email
//     name: String,          // user's name
//     adminId: String,       // if admin caused it
//     endpoint: String,      // API endpoint user hit
//     reason: String,        // for freezes, etc
//     loginAt: Date,
//     logoutAt: Date,
//     duration: Number,      // in seconds
// },

//   createdAt: { type: Date, default: Date.now, index: true }
// });
// module.exports = mongoose.model('Log', logSchema);

const logSchema = new mongoose.Schema({
  message: { type: String, required: true },
  level: { type: String, enum: ['info','warn','error'], default: 'info' },
  meta: {
    userId: { type: String },
    email: { type: String },
    name: { type: String },
    adminId: { type: String },
    endpoint: { type: String },
    reason: { type: String },
    loginAt: { type: Date },
    logoutAt: { type: Date },
    duration: { type: Number }, // in seconds
  },
  createdAt: { type: Date, default: Date.now, index: true }
});
module.exports = mongoose.model('Log', logSchema);