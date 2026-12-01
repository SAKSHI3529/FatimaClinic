import express from 'express';
import {
  getAvailableSlots,
  createBookingOrder,
  verifyAndConfirmPayment,
  getAppointmentByBookingId,
  getAllAppointments,
  updateAppointmentStatus,
  getDashboardMetrics
} from '../controllers/appointmentController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public Patient Booking Endpoints
router.get('/slots', getAvailableSlots);
router.post('/create-order', createBookingOrder);
router.post('/verify-payment', verifyAndConfirmPayment);
router.get('/receipt/:bookingId', getAppointmentByBookingId);

// Protected Admin Endpoints
router.get('/admin/list', authenticateToken, getAllAppointments);
router.get('/admin/metrics', authenticateToken, getDashboardMetrics);
router.patch('/admin/:id', authenticateToken, updateAppointmentStatus);

export default router;
