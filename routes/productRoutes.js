import express from 'express';
import { addProduct, searchProducts } from '../controllers/productController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Add product (protected route)
router.post('/', verifyToken, addProduct);

// Search products (public)
router.get('/', searchProducts);

export default router;
