import jwt from 'jsonwebtoken';
import User from '../models/useModel.js';

export const authenticate = (req, res, next) => {
  const token = req.header('Authorization')?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// Use after authenticate. Reads the role from the database, not the token,
// so removing someone's admin role takes effect at once.
export const requireAdmin = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('role').lean();
    if (user?.role !== 'admin') {
      return res.status(403).json({ message: 'Only an admin can do this' });
    }
    next();
  } catch (error) {
    console.error('Error checking admin role:', error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
};
