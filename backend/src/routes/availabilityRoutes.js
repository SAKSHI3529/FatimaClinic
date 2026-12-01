import express from 'express';
import { getAvailabilityConfig, updateAvailabilityConfig } from '../controllers/availabilityController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getAvailabilityConfig);
router.put('/', authenticateToken, updateAvailabilityConfig);

export default router;
