import { Router } from 'express';
import { 
  emailRateLimiter, 
  checkHoneypot, 
  validateAppointment, 
  validateEnquiry 
} from '../middleware/validation.js';
import { 
  handleAppointmentEmail, 
  handleEnquiryEmail 
} from '../controllers/emailController.js';

const router = Router();

// Apply rate limiter to all email submission endpoints
router.use(emailRateLimiter);

// POST /api/email/appointment
router.post('/appointment', checkHoneypot, validateAppointment, handleAppointmentEmail);

// POST /api/email/enquiry
router.post('/enquiry', checkHoneypot, validateEnquiry, handleEnquiryEmail);

export default router;
