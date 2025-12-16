import express from 'express';
import { body } from 'express-validator';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// Register
router.post('/register', 
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  register);

// Login
router.post('/login', login);

export default router;
