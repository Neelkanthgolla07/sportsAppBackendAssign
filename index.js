const mongoose = require("mongoose");
const express = require('express');
const dotenv = require("dotenv");

// Import routes
const tourRoutes = require('./routes/tourRoutes');
const matchRoutes = require('./routes/matchRoutes');
const newsRoutes = require('./routes/newsRoutes');

// Import middleware
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Import utilities
const { seedDatabase } = require('./utils/seedData');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const mongo_url = process.env.MONGO_URL;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware (simple implementation)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Database connection
mongoose.connect(mongo_url)
  .then(async () => {
    console.log("MongoDB connected successfully");
    // Seed database with sample data
    await seedDatabase();
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });

// Routes
app.get('/', (req, res) => {
  res.json({
    message: 'Sports Application API',
    version: '1.0.0',
    endpoints: {
      'GET /tour/matches/:tourName': 'Get all matches for a tour',
      'GET /sport/:sportName/tour/:tourName/match/:matchId': 'Get match details',
      'POST /news': 'Create news for a match or tour',
      'GET /news/match/:matchId': 'Get news by match ID',
      'GET /news/tour/:tourId': 'Get news by tour ID',
      'GET /news/sport/:sportId': 'Get news by sport ID'
    }
  });
});

// API Routes
app.use('/tour', tourRoutes);
app.use('/sport', matchRoutes);
app.use('/news', newsRoutes);

// Error handling middleware
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Sports Application API listening at http://localhost:${port}`);
  console.log('Available endpoints:');
  console.log('  GET /tour/matches/:tourName');
  console.log('  GET /sport/:sportName/tour/:tourName/match/:matchId');
  console.log('  POST /news');
  console.log('  GET /news/match/:matchId');
  console.log('  GET /news/tour/:tourId');
  console.log('  GET /news/sport/:sportId');
});