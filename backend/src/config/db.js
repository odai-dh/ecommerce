import mongoose from 'mongoose';
import { fillEmptyShop } from '../data/addSampleProducts.js';

const RETRY_DELAY = 30 * 1000;

// Mongoose reconnects by itself after a dropped connection, but never retries a
// failed first one. Without this, a paused database would need a manual restart.
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected Successfully');
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.error('⚠️  Trying again in 30 seconds. Check that the database is running and MONGO_URI is right.');
    setTimeout(connectDB, RETRY_DELAY);
    return;
  }

  try {
    await fillEmptyShop();
  } catch (error) {
    console.error(`Could not add the sample products: ${error.message}`);
  }
};

// Handle connection errors after initial connection
mongoose.connection.on('error', (err) => {
  console.error(`MongoDB connection error: ${err}`);
});

mongoose.connection.on('disconnected', () => {
  console.log('MongoDB disconnected. Attempting to reconnect...');
});

export default connectDB;
