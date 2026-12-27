import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();

// Render sits in front of the app; without this, the login rate limit
// counts every visitor as one.
app.set('trust proxy', 1);

// CORS configuration
app.use(
  cors({
    origin: [
      'http://localhost:3000',
      'https://sellby.netlify.app',
      /^https:\/\/deploy-preview-\d+--sellby\.netlify\.app$/,
    ],
    credentials: true,
  })
);

app.use(express.json());

// Health check endpoint (for Render and monitoring)
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'API is running',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'not connected',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Say so at once when the database is down, instead of letting each request wait 10 seconds
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ message: 'The database is not available. Try again in a minute.' });
  }
  next();
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

export default app;
