import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/productModel.js';
import addSampleProducts from './data/addSampleProducts.js';
import Counter from './models/counterModel.js';

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    // Clear existing products
    await Product.deleteMany();
    console.log('Existing products deleted');

    // Reset the counter for products
    await Counter.deleteMany({ name: 'product' });
    console.log('Product counter reset');

    await addSampleProducts();
    console.log('Dummy products added to the database');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
