import rateLimit from 'express-rate-limit';

// Rate Limiter to prevent automated spam and abuse
export const emailRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15, // limit each IP to 15 requests per 15 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many submissions from this connection. Please wait 15 minutes before trying again."
  }
});

// HTML escaping utility for sanitizing user inputs in email templates
export const escapeHtml = (str) => {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

// Email format regex (RFC 5322 compatible simplification)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Phone number regex (allows international or 10-15 digits with optional +, spaces, dashes)
const PHONE_REGEX = /^[+]?[\d\s-]{10,18}$/;

// Honeypot check middleware (silent drop for automated bot submissions)
export const checkHoneypot = (req, res, next) => {
  const honeypot = req.body.website || req.body._gotcha || req.body.company || req.body.honeypot;
  if (honeypot && honeypot.trim() !== '') {
    // Silently return success to mislead spambots without sending email
    return res.status(200).json({
      success: true,
      message: "Submission received."
    });
  }
  next();
};

// Validation middleware for Appointment form
export const validateAppointment = (req, res, next) => {
  const {
    name,
    patientName,
    email,
    patientEmail,
    phone,
    patientPhone,
    treatment,
    treatmentName,
    selectedTreatment,
    date,
    appointmentDate,
    selectedDate,
    time,
    timeSlot,
    selectedSlot,
    notes,
    additionalMessage,
    message
  } = req.body;

  const resolvedName = (name || patientName || '').trim();
  const resolvedEmail = (email || patientEmail || '').trim().toLowerCase();
  const resolvedPhone = (phone || patientPhone || '').trim();
  const resolvedTreatment = (treatment || treatmentName || selectedTreatment || '').trim();
  const resolvedDate = (date || appointmentDate || selectedDate || '').trim();
  const resolvedTime = (time || timeSlot || selectedSlot || '').trim();
  const resolvedMessage = (notes || additionalMessage || message || '').trim();

  const errors = [];

  if (!resolvedName || resolvedName.length < 2) {
    errors.push("Full Name is required (minimum 2 characters).");
  }

  if (!resolvedEmail || !EMAIL_REGEX.test(resolvedEmail)) {
    errors.push("A valid email address is required.");
  }

  if (!resolvedPhone || !PHONE_REGEX.test(resolvedPhone)) {
    errors.push("A valid phone number is required (at least 10 digits).");
  }

  if (!resolvedTreatment) {
    errors.push("Selected treatment is required.");
  }

  if (!resolvedDate) {
    errors.push("Preferred appointment date is required.");
  }

  if (!resolvedTime) {
    errors.push("Preferred time slot is required.");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors
    });
  }

  // Attach sanitized, normalized payload to request object
  req.sanitizedAppointment = {
    name: resolvedName,
    email: resolvedEmail,
    phone: resolvedPhone,
    treatment: resolvedTreatment,
    date: resolvedDate,
    time: resolvedTime,
    message: resolvedMessage
  };

  next();
};

// Validation middleware for Enquiry / Contact form
export const validateEnquiry = (req, res, next) => {
  const { name, email, phone, subject, message } = req.body;

  const resolvedName = (name || '').trim();
  const resolvedEmail = (email || '').trim().toLowerCase();
  const resolvedPhone = (phone || '').trim();
  const resolvedSubject = (subject || 'General Enquiry').trim();
  const resolvedMessage = (message || '').trim();

  const errors = [];

  if (!resolvedName || resolvedName.length < 2) {
    errors.push("Name is required (minimum 2 characters).");
  }

  if (!resolvedEmail || !EMAIL_REGEX.test(resolvedEmail)) {
    errors.push("A valid email address is required.");
  }

  if (resolvedPhone && !PHONE_REGEX.test(resolvedPhone)) {
    errors.push("Phone number format is invalid.");
  }

  if (!resolvedMessage || resolvedMessage.length < 5) {
    errors.push("Message is required (minimum 5 characters).");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed.",
      errors
    });
  }

  // Attach sanitized, normalized payload
  req.sanitizedEnquiry = {
    name: resolvedName,
    email: resolvedEmail,
    phone: resolvedPhone || 'Not provided',
    subject: resolvedSubject,
    message: resolvedMessage
  };

  next();
};
