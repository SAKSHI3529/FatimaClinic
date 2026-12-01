/**
 * Frontend Standalone Client-Side Service
 * 
 * Provides 100% self-contained data, appointment scheduling,
 * test payment simulation, and admin management using localStorage.
 * No external backend server required.
 */

const STORAGE_KEY = 'fatima_appointments_data';

// Initial realistic seed data for standalone demonstration
const INITIAL_APPOINTMENTS = [
  {
    id: "apt-1",
    bookingId: "FC-202611-1001",
    patientName: "Ayesha Malik",
    patientPhone: "+91 98111 22334",
    patientEmail: "ayesha@example.com",
    treatmentName: "14-Step Hydra Facial",
    appointmentDate: new Date().toISOString().split('T')[0],
    timeSlot: "11:30 AM",
    consultationFee: 800,
    status: "CONFIRMED",
    paymentStatus: "SUCCESS",
    razorpayPaymentId: "pay_live_test_001",
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString()
  },
  {
    id: "apt-2",
    bookingId: "FC-202611-1002",
    patientName: "Rohit Malhotra",
    patientPhone: "+91 98222 33445",
    patientEmail: "rohit@example.com",
    treatmentName: "Clinical Skin & Acne Treatments",
    appointmentDate: new Date().toISOString().split('T')[0],
    timeSlot: "08:00 PM",
    consultationFee: 800,
    status: "CONFIRMED",
    paymentStatus: "SUCCESS",
    razorpayPaymentId: "pay_live_test_002",
    createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString()
  },
  {
    id: "apt-3",
    bookingId: "FC-202611-1003",
    patientName: "Simran Kaur",
    patientPhone: "+91 98333 44556",
    patientEmail: "simran@example.com",
    treatmentName: "Carbon Laser Facial",
    appointmentDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    timeSlot: "12:30 PM",
    consultationFee: 800,
    status: "CONFIRMED",
    paymentStatus: "SUCCESS",
    razorpayPaymentId: "pay_live_test_003",
    createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString()
  },
  {
    id: "apt-4",
    bookingId: "FC-202611-1004",
    patientName: "Vikram Mehta",
    patientPhone: "+91 98444 55667",
    patientEmail: "vikram@example.com",
    treatmentName: "Hair Fall Treatment",
    appointmentDate: new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0],
    timeSlot: "09:00 PM",
    consultationFee: 800,
    status: "PENDING_PAYMENT",
    paymentStatus: "PENDING",
    createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString()
  }
];

function getStoredAppointments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_APPOINTMENTS));
      return INITIAL_APPOINTMENTS;
    }
    return JSON.parse(raw);
  } catch (e) {
    console.warn("Storage read error, using memory fallback", e);
    return INITIAL_APPOINTMENTS;
  }
}

function saveStoredAppointments(appointments) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  } catch (e) {
    console.warn("Storage write error", e);
  }
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
  // Send appointment email request to backend Google SMTP endpoint
  async sendAppointmentEmail(formData) {
    const res = await fetch(`${API_BASE_URL}/email/appointment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || (data.errors && data.errors.join(', ')) || "Failed to submit appointment request.");
    }
    return data;
  },

  // Send enquiry email to backend Google SMTP endpoint
  async sendEnquiryEmail(formData) {
    const res = await fetch(`${API_BASE_URL}/email/enquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || (data.errors && data.errors.join(', ')) || "Failed to submit enquiry.");
    }
    return data;
  },

  // Appointment slot calculation matching clinic shifts (Morning: 11:30 - 15:00, Evening: 19:30 - 23:30)
  async getSlots(dateStr) {
    const shiftTimes = [
      // Morning Shift: 11:30 AM - 3:00 PM (11:30 - 15:00)
      { time: "11:30 AM", period: "Morning" },
      { time: "12:00 PM", period: "Morning" },
      { time: "12:30 PM", period: "Morning" },
      { time: "01:00 PM", period: "Morning" },
      { time: "01:30 PM", period: "Morning" },
      { time: "02:00 PM", period: "Morning" },
      { time: "02:30 PM", period: "Morning" },
      // Evening Shift: 7:30 PM - 11:30 PM (19:30 - 23:30)
      { time: "07:30 PM", period: "Evening" },
      { time: "08:00 PM", period: "Evening" },
      { time: "08:30 PM", period: "Evening" },
      { time: "09:00 PM", period: "Evening" },
      { time: "09:30 PM", period: "Evening" },
      { time: "10:00 PM", period: "Evening" },
      { time: "10:30 PM", period: "Evening" },
      { time: "11:00 PM", period: "Evening" }
    ];

    const currentAppointments = getStoredAppointments();
    const bookedForDate = currentAppointments
      .filter(a => a.appointmentDate === dateStr && a.status !== 'CANCELLED')
      .map(a => a.timeSlot);

    return {
      success: true,
      available: true,
      date: dateStr,
      slots: shiftTimes.map(slot => ({
        ...slot,
        isBooked: bookedForDate.includes(slot.time)
      }))
    };
  },

  // Create direct confirmed booking (No payment required)
  async createBooking(bookingData) {
    const appointments = getStoredAppointments();
    const now = new Date();
    const bookingId = `FC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newAppointment = {
      id: `apt_${Date.now()}`,
      bookingId,
      ...bookingData,
      consultationFee: 800,
      status: "CONFIRMED",
      paymentStatus: "PAY_AT_CLINIC",
      createdAt: now.toISOString()
    };

    appointments.unshift(newAppointment);
    saveStoredAppointments(appointments);

    return {
      success: true,
      appointment: newAppointment
    };
  },

  // Create appointment order locally
  async createBookingOrder(bookingData) {
    const appointments = getStoredAppointments();
    const now = new Date();
    const bookingId = `FC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newAppointment = {
      id: `apt_${Date.now()}`,
      bookingId,
      ...bookingData,
      consultationFee: 800,
      status: "PENDING_PAYMENT",
      paymentStatus: "PENDING",
      slotExpiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
      createdAt: now.toISOString()
    };

    appointments.unshift(newAppointment);
    saveStoredAppointments(appointments);

    return {
      success: true,
      appointment: newAppointment,
      razorpayOrder: {
        id: `order_local_${Date.now()}`,
        amount: 80000,
        currency: "INR",
        keyId: "rzp_test_FATIMACLINIC2026"
      }
    };
  },

  // Verify and confirm payment locally
  async verifyPayment(paymentPayload) {
    const appointments = getStoredAppointments();
    const targetBookingId = paymentPayload.bookingId;
    let foundIndex = appointments.findIndex(a => a.bookingId === targetBookingId || a.id === targetBookingId);

    if (foundIndex === -1 && appointments.length > 0) {
      foundIndex = 0; // fallback to most recent
    }

    if (foundIndex !== -1) {
      appointments[foundIndex].status = "CONFIRMED";
      appointments[foundIndex].paymentStatus = "SUCCESS";
      appointments[foundIndex].razorpayPaymentId = paymentPayload.razorpayPaymentId || `pay_test_${Date.now()}`;
      saveStoredAppointments(appointments);

      return {
        success: true,
        message: "Payment verified successfully in frontend standalone mode.",
        appointment: appointments[foundIndex]
      };
    }

    return {
      success: true,
      message: "Payment verified successfully.",
      appointment: {
        bookingId: targetBookingId || "FC-202611-9988",
        status: "CONFIRMED",
        paymentStatus: "SUCCESS",
        razorpayPaymentId: paymentPayload.razorpayPaymentId || `pay_test_${Date.now()}`
      }
    };
  },

  // Retrieve appointment receipt
  async getAppointmentReceipt(bookingId) {
    const appointments = getStoredAppointments();
    const apt = appointments.find(a => a.bookingId === bookingId || a.id === bookingId);
    if (apt) {
      return { success: true, appointment: apt };
    }
    return null;
  },

  // Admin login locally
  async login(credentials) {
    const validEmail = "admin@fatimaclinic.com";
    const validPass = ["admin123", "password", "fatima2026"];

    if (credentials.email === validEmail && validPass.includes(credentials.password)) {
      return {
        success: true,
        token: "mock_admin_local_token_2026",
        user: {
          id: "admin-1",
          name: "Dr. Parvez Shaikh (Admin)",
          email: "admin@fatimaclinic.com",
          role: "ADMIN"
        }
      };
    }

    return {
      success: false,
      message: "Invalid email or password. Use admin@fatimaclinic.com / admin123"
    };
  },

  // Admin appointment list
  async getAdminAppointments(token, queryParams = {}) {
    let appointments = getStoredAppointments();

    if (queryParams.status && queryParams.status !== 'ALL') {
      appointments = appointments.filter(a => a.status === queryParams.status);
    }
    if (queryParams.date) {
      appointments = appointments.filter(a => a.appointmentDate === queryParams.date);
    }
    if (queryParams.search) {
      const q = queryParams.search.toLowerCase();
      appointments = appointments.filter(a => 
        (a.patientName && a.patientName.toLowerCase().includes(q)) ||
        (a.bookingId && a.bookingId.toLowerCase().includes(q)) ||
        (a.patientPhone && a.patientPhone.includes(q)) ||
        (a.treatmentName && a.treatmentName.toLowerCase().includes(q))
      );
    }

    return {
      success: true,
      appointments
    };
  },

  // Admin metrics
  async getAdminMetrics(token) {
    const appointments = getStoredAppointments();
    const todayStr = new Date().toISOString().split('T')[0];

    const todayCount = appointments.filter(a => a.appointmentDate === todayStr).length;
    const upcomingCount = appointments.filter(a => a.appointmentDate > todayStr && a.status !== 'CANCELLED').length;
    const successfulPayments = appointments.filter(a => a.paymentStatus === 'SUCCESS').length;
    const pendingPayments = appointments.filter(a => a.paymentStatus === 'PENDING').length;
    const totalRevenue = successfulPayments * 800;

    return {
      success: true,
      metrics: {
        total: appointments.length,
        today: todayCount,
        upcoming: upcomingCount,
        pendingPayments,
        successfulPayments,
        totalRevenue
      }
    };
  },

  // Admin status update
  async updateAppointmentStatus(token, id, payload) {
    const appointments = getStoredAppointments();
    const idx = appointments.findIndex(a => a.id === id || a.bookingId === id);
    if (idx !== -1) {
      appointments[idx] = { ...appointments[idx], ...payload };
      saveStoredAppointments(appointments);
      return { success: true, message: "Status updated successfully.", appointment: appointments[idx] };
    }
    return { success: false, message: "Appointment not found." };
  }
};

export default api;
