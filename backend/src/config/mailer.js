import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com';
const smtpPort = Number(process.env.SMTP_PORT) || 587;
const smtpSecure = process.env.SMTP_SECURE === 'true';

// Create reusable Nodemailer transporter using Google Gmail SMTP (STARTTLS)
export const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpSecure, // false for port 587 (uses STARTTLS)
  requireTLS: true,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD
  },
  tls: {
    rejectUnauthorized: true
  }
});

/**
 * Verify SMTP connectivity when server starts
 */
export const verifyTransporter = async () => {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass || pass === 'placeholder_app_password' || pass === 'your_16_char_app_password') {
    console.warn('[Fatima Clinic Mailer] Notice: GMAIL_USER or GMAIL_APP_PASSWORD contains placeholder credentials.');
    console.warn('[Fatima Clinic Mailer] To send live emails, generate a Google App Password and add it to backend/.env.');
    return false;
  }

  try {
    await transporter.verify();
    console.log('[Fatima Clinic Mailer] Google Gmail SMTP Transporter connection verified successfully.');
    return true;
  } catch (err) {
    console.error('[Fatima Clinic Mailer] SMTP verification error:', err.message);
    return false;
  }
};

export default transporter;
