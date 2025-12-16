import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import { placeOrder } from '../controllers/orderController.js';

const router = express.Router();

router.post('/', verifyToken, placeOrder);

export default router;
