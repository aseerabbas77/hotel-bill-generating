// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const billRoutes = require('./routes/billRoutes');

// require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection - use MONGO_URI env var or local default
const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hotel-bill';
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/bills', billRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// nodemon ServiceWorkerRegistration.json