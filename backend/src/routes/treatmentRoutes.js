import express from 'express';
import { getTreatments, updateTreatment } from '../controllers/treatmentController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getTreatments);
router.put('/:id', authenticateToken, updateTreatment);

export default router;
