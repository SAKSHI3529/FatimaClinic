import express from 'express';
import { getProducts, updateProduct } from '../controllers/productController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getProducts);
router.put('/:id', authenticateToken, updateProduct);

export default router;
