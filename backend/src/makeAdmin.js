// Gives an existing account the admin role: npm run make-admin -- you@example.com
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/useModel.js';

dotenv.config();

const email = process.argv[2]?.trim();
if (!email) {
  console.error('Usage: npm run make-admin -- you@example.com');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  // Older accounts were saved with the email exactly as typed
  const user =
    (await User.findOne({ email: email.toLowerCase() })) || (await User.findOne({ email }));
  if (!user) throw new Error(`No account uses ${email}. Register on the site first.`);
  user.role = 'admin';
  await user.save();
  console.log(`${user.email} is now an admin. Log out and in again to see Manage products.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
