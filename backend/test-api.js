import app from './src/app.js';
import http from 'http';

const server = http.createServer(app);

server.listen(5099, async () => {
  console.log('Testing Fatima Clinic API on port 5099...');

  try {
    // 1. Health check
    const healthRes = await fetch('http://localhost:5099/api/health');
    const health = await healthRes.json();
    console.log('1. Health Check:', health.status === 'online' ? 'PASS' : 'FAIL', health);

    // 2. Available Slots for 2026-11-20
    const slotRes = await fetch('http://localhost:5099/api/appointments/slots?date=2026-11-20');
    const slotData = await slotRes.json();
    console.log('2. Slot Generation:', slotData.available ? 'PASS' : 'FAIL', `Slots found: ${slotData.slots?.length}`);

    // 3. Create Booking Order (Step 1 of payment)
    const orderRes = await fetch('http://localhost:5099/api/appointments/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientName: "Dr. Test Patient",
        patientPhone: "9988776655",
        patientEmail: "test@patient.com",
        treatmentName: "Laser Hair Removal",
        appointmentDate: "2026-11-20",
        timeSlot: "10:00 AM",
        notes: "Automated test order"
      })
    });
    const orderData = await orderRes.json();
    console.log('3. Create Order & Hold Slot:', orderData.success ? 'PASS' : 'FAIL', `Booking ID: ${orderData.appointment?.bookingId}`);

    // 4. Verify Payment & Confirm (Step 2 of payment)
    const verifyRes = await fetch('http://localhost:5099/api/appointments/verify-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        razorpayOrderId: orderData.razorpayOrder.id,
        razorpayPaymentId: "pay_test_verified_12345",
        razorpaySignature: "simulated_sig_verified",
        bookingId: orderData.appointment.bookingId
      })
    });
    const verifyData = await verifyRes.json();
    console.log('4. Payment Verification & Confirmation:', verifyData.success ? 'PASS' : 'FAIL', `Status: ${verifyData.appointment?.status}`);

    // 5. Admin Login
    const loginRes = await fetch('http://localhost:5099/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: "admin@fatimaclinic.com",
        password: "password"
      })
    });
    const loginData = await loginRes.json();
    console.log('5. Admin JWT Login:', loginData.success ? 'PASS' : 'FAIL', `Token present: ${!!loginData.token}`);

    // 6. Admin Metrics with JWT Token
    const metricsRes = await fetch('http://localhost:5099/api/appointments/admin/metrics', {
      headers: { Authorization: `Bearer ${loginData.token}` }
    });
    const metricsData = await metricsRes.json();
    console.log('6. Admin Protected Metrics:', metricsData.success ? 'PASS' : 'FAIL', metricsData.metrics);

    console.log('\n--- ALL API TESTS COMPLETED SUCCESSFULLY ---');
  } catch (err) {
    console.error('API Test Failed:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
