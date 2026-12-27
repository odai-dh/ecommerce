import express from 'express';
import { authenticate, requireAdmin } from '../middleware/authMiddleware.js';


import {
    createProductController,
    getProductsController,
    getProductByIdController,
    updateProductController,
    deleteProductController,
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProductsController);
router.get('/auth', authenticate, requireAdmin, getProductsController);
router.get('/:id',  getProductByIdController);
router.post('/', authenticate, requireAdmin, createProductController);
router.put('/:id', authenticate, requireAdmin, updateProductController);
router.delete('/:id', authenticate, requireAdmin, deleteProductController);

export default router;