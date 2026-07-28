require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connecté !'))
  .catch(err => console.log('❌ Erreur MongoDB:', err));

// Routes
const productRoutes = require('./routes/products');
const paymentRoutes = require('./routes/payments');
const emailRoutes = require('./routes/emails');

app.use('/api/products', productRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/emails', emailRoutes);

// Route de test
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: '🚀 Serveur K-Shop prêt !' });
});

// Serve HTML
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
});