require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const mongoose = require('mongoose');
const adminAuthRoutes = require('./routes/adminAuth');
const adminDashboardRoutes = require('./routes/adminDashboard');
const trackActivity = require('./middleware/trackActivity')
const authMiddleware = require('./middleware/userAuth')


const app = express();




app.use(express.json({ limit: '200kb' }));
// app.use(cors());
const allowedOrigins = [
  "http://localhost:5050",
  "https://admin-dashboard-ten-wheat-22.vercel.app",
  "https://www.admin-dashboard-ten-wheat-22.vercel.app",
  
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("CORS not allowed for this origin"));
    }
  },
  credentials: true
}))
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));
// connect
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected for admin backend'))
  .catch((e) => {
    console.error('MongoDB connection error', e);
    process.exit(1);
  });


// route mounts
app.use('/api/admin', adminAuthRoutes);
app.use('/api/admin', adminDashboardRoutes);
app.use('/api', authMiddleware, trackActivity)

// health
app.get('/health', (req, res) => res.json({ ok: true }));




const PORT = process.env.PORT || 5050;
app.listen(PORT, async () => {
  console.log(`Admin backend listening on ${PORT}`);
  // create default admin if not exists
  const createDefaultAdmin = require('./scripts/createDefaultAdmin');
  await createDefaultAdmin();
});


