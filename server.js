require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');

const app = express();
const products = require('./products');

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Serve Digital Asset Links for Android verification
app.get('/.well-known/assetlinks.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'assetlinks.json'));
});

// API: Get all products
app.get('/api/products', (req, res) => {
  res.json(products.getAll(process.env.BASE_URL));
});

// API: Get product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.getById(req.params.id, process.env.BASE_URL);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API running at ${process.env.BASE_URL}`);
});
