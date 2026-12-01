import { v4 as uuidv4 } from 'uuid';
import { getDB, saveDB } from '../utils/storage.js';
import { RazorpayService } from '../services/razorpayService.js';
import { SlotService } from '../services/slotService.js';
import { config } from '../config/index.js';

export const getAvailableSlots = (req, res) => {
  const { date } = req.query;

  if (!date) {
    return res.status(400).json({ success: false, message: "Date query parameter is required (YYYY-MM-DD)." });
  }

  const slotInfo = SlotService.getAvailableSlotsForDate(date);
  return res.json({ success: true, ...slotInfo });
};

/**
 * Step 1 of Booking: Create pending reservation and Razorpay Order
 */
export const createBookingOrder = (req, res) => {
  const {
    patientName,
    patientPhone,
    patientEmail,
    treatmentId,
    treatmentName,
    appointmentDate,
    timeSlot,
    notes
  } = req.body;

  if (!patientName || !patientPhone || !patientEmail || !treatmentName || !appointmentDate || !timeSlot) {
    return res.status(400).json({
      success: false,
      message: "All patient contact details, treatment, date, and time slot are required."
    });
  }

  const db = getDB();

  // Check if slot is already confirmed
  const alreadyConfirmed = db.appointments.some(
    a => a.appointmentDate === appointmentDate && a.timeSlot === timeSlot && a.status === 'CONFIRMED'
  );

  if (alreadyConfirmed) {
    return res.status(409).json({
      success: false,
      message: "This appointment slot was just booked by another patient. Please select an alternate time."
    });
  }

  const fee = db.clinicConfig.consultationFee || config.clinic.standardConsultationFee;
  const bookingId = `FC-${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

  // Create Razorpay order
  const razorpayOrder = RazorpayService.createOrder({
    amount: fee,
    currency: "INR",
    receipt: bookingId,
    notes: {
      patientName,
      patientPhone,
      treatmentName,
      appointmentDate,
      timeSlot
    }
  });

  // Slot held for 15 minutes
  const slotExpiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

  const newAppointment = {
    id: uuidv4(),
    bookingId,
    patientName,
    patientPhone,
    patientEmail,
    treatmentId: treatmentId || "general-consultation",
    treatmentName,
    appointmentDate,
    timeSlot,
    notes: notes || "",
    consultationFee: fee,
    status: "PENDING_PAYMENT",
    paymentStatus: "PENDING",
    razorpayOrderId: razorpayOrder.id,
    razorpayPaymentId: null,
    slotExpiresAt,
    createdAt: new Date().toISOString()
  };

  db.appointments.push(newAppointment);
  saveDB(db);

  return res.status(201).json({
    success: true,
    message: "Appointment order created. Please complete consultation fee payment.",
    appointment: {
      id: newAppointment.id,
      bookingId: newAppointment.bookingId,
      patientName: newAppointment.patientName,
      treatmentName: newAppointment.treatmentName,
      appointmentDate: newAppointment.appointmentDate,
      timeSlot: newAppointment.timeSlot,
      fee: newAppointment.consultationFee,
      slotExpiresAt: newAppointment.slotExpiresAt
    },
    razorpayOrder: {
      id: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      keyId: razorpayOrder.keyId
    }
  });
};

/**
 * Step 2 of Booking: Verify Razorpay payment signature & confirm booking
 */
export const verifyAndConfirmPayment = (req, res) => {
  const {
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
    bookingId
  } = req.body;

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return res.status(400).json({
      success: false,
      message: "Payment verification details (orderId, paymentId, signature) are required."
    });
  }

  const isValid = RazorpayService.verifySignature({
    orderId: razorpayOrderId,
    paymentId: razorpayPaymentId,
    signature: razorpaySignature
  });

  if (!isValid) {
    return res.status(400).json({
      success: false,
      message: "Payment signature verification failed. Appointment could not be confirmed."
    });
  }

  const db = getDB();
  const appointmentIndex = db.appointments.findIndex(
    a => a.razorpayOrderId === razorpayOrderId || a.bookingId === bookingId
  );

  if (appointmentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Associated appointment record not found."
    });
  }

  // Confirm appointment
  const apt = db.appointments[appointmentIndex];
  apt.status = "CONFIRMED";
  apt.paymentStatus = "SUCCESS";
  apt.razorpayPaymentId = razorpayPaymentId;
  apt.confirmedAt = new Date().toISOString();

  // Record payment
  db.payments.push({
    id: uuidv4(),
    appointmentId: apt.id,
    bookingId: apt.bookingId,
    amount: apt.consultationFee,
    currency: "INR",
    razorpayOrderId,
    razorpayPaymentId,
    status: "SUCCESS",
    createdAt: new Date().toISOString()
  });

  saveDB(db);

  return res.json({
    success: true,
    message: "Your appointment has been successfully booked!",
    appointment: apt
  });
};

/**
 * Public lookup of appointment by booking ID
 */
export const getAppointmentByBookingId = (req, res) => {
  const { bookingId } = req.params;
  const db = getDB();
  const apt = db.appointments.find(a => a.bookingId.toLowerCase() === bookingId.toLowerCase());

  if (!apt) {
    return res.status(404).json({ success: false, message: "Appointment not found." });
  }

  return res.json({ success: true, appointment: apt });
};

/**
 * Admin: List appointments with filters
 */
export const getAllAppointments = (req, res) => {
  const { status, date, search } = req.query;
  const db = getDB();

  let list = [...db.appointments];

  if (status && status !== 'ALL') {
    list = list.filter(a => a.status === status);
  }

  if (date) {
    list = list.filter(a => a.appointmentDate === date);
  }

  if (search) {
    const s = search.toLowerCase();
    list = list.filter(a => 
      a.patientName.toLowerCase().includes(s) || 
      a.patientPhone.includes(s) || 
      a.bookingId.toLowerCase().includes(s)
    );
  }

  // Sort descending by date
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return res.json({
    success: true,
    total: list.length,
    appointments: list
  });
};

/**
 * Admin: Update appointment status (e.g. COMPLETED, CANCELLED, RESCHEDULED)
 */
export const updateAppointmentStatus = (req, res) => {
  const { id } = req.params;
  const { status, newDate, newSlot, notes } = req.body;

  const db = getDB();
  const index = db.appointments.findIndex(a => a.id === id || a.bookingId === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Appointment not found." });
  }

  if (status) db.appointments[index].status = status;
  if (newDate) db.appointments[index].appointmentDate = newDate;
  if (newSlot) db.appointments[index].timeSlot = newSlot;
  if (notes) db.appointments[index].notes = notes;

  db.appointments[index].updatedAt = new Date().toISOString();
  saveDB(db);

  return res.json({
    success: true,
    message: "Appointment updated successfully.",
    appointment: db.appointments[index]
  });
};

/**
 * Admin KPI Metrics
 */
export const getDashboardMetrics = (req, res) => {
  const db = getDB();
  const appointments = db.appointments;
  const payments = db.payments;

  const todayStr = new Date().toISOString().split('T')[0];

  const total = appointments.length;
  const today = appointments.filter(a => a.appointmentDate === todayStr && a.status === 'CONFIRMED').length;
  const upcoming = appointments.filter(a => a.appointmentDate >= todayStr && a.status === 'CONFIRMED').length;
  const pendingPayments = appointments.filter(a => a.paymentStatus === 'PENDING').length;
  const successfulPayments = payments.filter(p => p.status === 'SUCCESS').length;
  const totalRevenue = payments.reduce((acc, p) => p.status === 'SUCCESS' ? acc + (p.amount || 0) : acc, 0);

  return res.json({
    success: true,
    metrics: {
      total,
      today,
      upcoming,
      pendingPayments,
      successfulPayments,
      totalRevenue
    }
  });
};
