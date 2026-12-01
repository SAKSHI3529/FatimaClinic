import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || "fatima_clinic_jwt_super_secret_key_2026",
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_FATIMACLINIC2026",
    keySecret: process.env.RAZORPAY_KEY_SECRET || "fatima_secret_test_key_849201"
  },
  clinic: {
    name: "Fatima Clinic",
    tagline: "CONSULTATION | TREATMENT | CARE",
    standardConsultationFee: 800 // INR
  }
};
