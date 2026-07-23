require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/insight_by_harsh';

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Database Connection
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    console.log('Ensure MongoDB is running locally or specify a valid MONGODB_URI in your .env file.');
  });

// Routes
const enquiryRoutes = require('./routes/enquiry');
app.use('/api', enquiryRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Serve static frontend in production (optional, we can just run separate dev servers)
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'API Route Not Found' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API base endpoint: http://localhost:${PORT}/api`);
});
