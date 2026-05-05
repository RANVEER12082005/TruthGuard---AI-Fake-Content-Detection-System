const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://localhost:27017/truthguard')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.log('❌ MongoDB Error:', err));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/detection', require('./routes/detectionRoutes'));

app.get('/', (req, res) => {
  res.json({ message: '✅ TruthGuard Backend Running' });
});

app.listen(8080, () => {
  console.log('🚀 Server running on http://localhost:8080');
});