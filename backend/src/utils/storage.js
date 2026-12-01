import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../../data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const defaultInitialData = {
  users: [
    {
      id: "admin-1",
      email: "admin@fatimaclinic.com",
      passwordHash: "$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi", // "password"
      name: "Dr. Parvez Shaikh (Admin)",
      role: "ADMIN"
    }
  ],
  clinicConfig: {
    name: "Fatima's General & Laser Skin Hair Clinic",
    doctorName: "Dr. Parvez Shaikh (MBBS)",
    workingDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    shifts: [
      { name: "Morning", start: "11:30", end: "15:00" },
      { name: "Evening", start: "19:30", end: "23:30" }
    ],
    openingTime: "11:30",
    closingTime: "23:30",
    slotDurationMinutes: 30,
    consultationFee: 800,
    blockedDates: []
  },
  appointments: [
    {
      id: "apt-sample-1",
      bookingId: "FC-202611-1001",
      patientName: "Ayesha Malik",
      patientPhone: "+91 98111 22334",
      patientEmail: "ayesha@example.com",
      treatmentId: "laser-hair-removal",
      treatmentName: "Laser Hair Removal",
      doctorId: "dr-parvez-shaikh",
      doctorName: "Dr. Parvez Shaikh (MBBS)",
      appointmentDate: "2026-11-20",
      timeSlot: "11:30 AM",
      notes: "First time laser consultation for full face.",
      consultationFee: 800,
      status: "CONFIRMED",
      paymentStatus: "SUCCESS",
      razorpayOrderId: "order_mock_1001",
      razorpayPaymentId: "pay_mock_1001",
      createdAt: new Date().toISOString()
    },
    {
      id: "apt-sample-2",
      bookingId: "FC-202611-1002",
      patientName: "Rohit Malhotra",
      patientPhone: "+91 98222 33445",
      patientEmail: "rohit@example.com",
      treatmentId: "skin-treatments",
      treatmentName: "Clinical Skin & Acne Treatments",
      doctorId: "dr-parvez-shaikh",
      doctorName: "Dr. Parvez Shaikh (MBBS)",
      appointmentDate: "2026-11-20",
      timeSlot: "03:30 PM",
      notes: "Severe breakout flare-up on forehead.",
      consultationFee: 800,
      status: "CONFIRMED",
      paymentStatus: "SUCCESS",
      razorpayOrderId: "order_mock_1002",
      razorpayPaymentId: "pay_mock_1002",
      createdAt: new Date().toISOString()
    }
  ],
  payments: [
    {
      id: "pay-sample-1",
      appointmentId: "apt-sample-1",
      amount: 800,
      currency: "INR",
      razorpayOrderId: "order_mock_1001",
      razorpayPaymentId: "pay_mock_1001",
      status: "SUCCESS",
      createdAt: new Date().toISOString()
    }
  ]
};

// Initialize file if not exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify(defaultInitialData, null, 2), 'utf-8');
}

export const getDB = () => {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading database file, returning default data", err);
    return defaultInitialData;
  }
};

export const saveDB = (data) => {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error("Error writing to database file", err);
    return false;
  }
};
