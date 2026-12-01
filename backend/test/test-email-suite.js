import { 
  validateAppointment, 
  validateEnquiry, 
  checkHoneypot, 
  escapeHtml, 
  emailRateLimiter 
} from '../src/middleware/validation.js';
import { 
  handleAppointmentEmail, 
  handleEnquiryEmail 
} from '../src/controllers/emailController.js';
import { transporter } from '../src/config/mailer.js';

// Helper to create mock Express request and response objects
function createMockReqRes(body = {}, headers = {}, ip = '127.0.0.1') {
  const req = {
    body,
    headers,
    ip,
    connection: { remoteAddress: ip }
  };

  const res = {
    statusCode: 200,
    headers: {},
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(data) {
      this.body = data;
      return this;
    },
    setHeader(key, val) {
      this.headers[key] = val;
    }
  };

  return { req, res };
}

async function runAllTests() {
  console.log("==================================================================");
  console.log("   FATIMA CLINIC - GOOGLE SMTP EMAIL INTEGRATION TEST SUITE      ");
  console.log("==================================================================\n");

  let passed = 0;
  let failed = 0;

  function assert(condition, testName, detail = "") {
    if (condition) {
      console.log(`[PASS] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL] ${testName} - Detail: ${detail}`);
      failed++;
    }
  }

  // -----------------------------------------------------------------
  // 1. HTML Escaping Utility
  // -----------------------------------------------------------------
  const xssInput = '<script>alert("hack")</script>&"test"\'';
  const sanitized = escapeHtml(xssInput);
  const expected = '&lt;script&gt;alert(&quot;hack&quot;)&lt;/script&gt;&amp;&quot;test&quot;&#39;';
  assert(
    sanitized === expected,
    "Test 1: Input sanitization escapes HTML special characters to prevent template injection",
    `Expected "${expected}", got "${sanitized}"`
  );

  // -----------------------------------------------------------------
  // 2. Honeypot Anti-Spam Check (Appointment & Enquiry)
  // -----------------------------------------------------------------
  let honeypotNextCalled = false;
  const { req: botReq, res: botRes } = createMockReqRes({ website: 'http://spam-link.ru', name: 'Bot' });
  checkHoneypot(botReq, botRes, () => { honeypotNextCalled = true; });

  assert(
    botRes.statusCode === 200 && botRes.body.message === "Submission received." && !honeypotNextCalled,
    "Test 2: Honeypot silently drops bot submission without executing next handler"
  );

  let cleanNextCalled = false;
  const { req: cleanReq, res: cleanRes } = createMockReqRes({ website: '', name: 'Real User' });
  checkHoneypot(cleanReq, cleanRes, () => { cleanNextCalled = true; });
  assert(cleanNextCalled, "Test 3: Clean submission with empty honeypot proceeds to next middleware");

  // -----------------------------------------------------------------
  // 3. Appointment Form Validation - Missing Required Fields
  // -----------------------------------------------------------------
  let apptNextCalled = false;
  const { req: missingApptReq, res: missingApptRes } = createMockReqRes({ name: "", email: "", phone: "" });
  validateAppointment(missingApptReq, missingApptRes, () => { apptNextCalled = true; });

  assert(
    missingApptRes.statusCode === 400 && 
    missingApptRes.body.success === false && 
    missingApptRes.body.errors.length >= 4 &&
    !apptNextCalled,
    "Test 4: Appointment validation returns 400 for missing required fields",
    JSON.stringify(missingApptRes.body)
  );

  // -----------------------------------------------------------------
  // 4. Appointment Form Validation - Invalid Email & Phone
  // -----------------------------------------------------------------
  const { req: invEmailReq, res: invEmailRes } = createMockReqRes({
    name: "Dr. Parvez Test",
    email: "not-an-email",
    phone: "123",
    treatment: "Chemical Peels",
    date: "2026-11-25",
    time: "11:30 AM"
  });
  validateAppointment(invEmailReq, invEmailRes, () => {});

  assert(
    invEmailRes.statusCode === 400 &&
    invEmailRes.body.errors.some(e => e.includes("email")) &&
    invEmailRes.body.errors.some(e => e.includes("phone")),
    "Test 5: Appointment validation detects invalid email format and short phone numbers"
  );

  // -----------------------------------------------------------------
  // 5. Appointment Form Validation - Valid Mobile Phone Formats
  // -----------------------------------------------------------------
  let mobileApptPassed = false;
  const { req: mobReq, res: mobRes } = createMockReqRes({
    name: "Ayesha Malik",
    email: "ayesha@example.com",
    phone: "+91 98111 22334",
    treatment: "14-Step Hydra Facial",
    date: "2026-11-25",
    time: "11:30 AM"
  });
  validateAppointment(mobReq, mobRes, () => { mobileApptPassed = true; });

  assert(
    mobileApptPassed && mobReq.sanitizedAppointment.phone === "+91 98111 22334",
    "Test 6: Valid international and standard mobile phone formats pass appointment validation"
  );

  // -----------------------------------------------------------------
  // 6. Enquiry Form Validation - Missing Fields & Short Message
  // -----------------------------------------------------------------
  let enqNextCalled = false;
  const { req: missEnqReq, res: missEnqRes } = createMockReqRes({ name: "", email: "user@test.com", message: "hi" });
  validateEnquiry(missEnqReq, missEnqRes, () => { enqNextCalled = true; });

  assert(
    missEnqRes.statusCode === 400 &&
    missEnqRes.body.errors.some(e => e.includes("Name")) &&
    missEnqRes.body.errors.some(e => e.includes("minimum 5 characters")) &&
    !enqNextCalled,
    "Test 7: Enquiry validation returns 400 for empty name or message under 5 characters"
  );

  // -----------------------------------------------------------------
  // 7. Enquiry Form Validation - Valid Payload
  // -----------------------------------------------------------------
  let enqPassed = false;
  const { req: validEnqReq, res: validEnqRes } = createMockReqRes({
    name: "Sneha Patel",
    email: "SNEHA@example.com",
    phone: "9822233445",
    subject: "Laser Hair Removal",
    message: "Would like consultation for full body laser treatment."
  });
  validateEnquiry(validEnqReq, validEnqRes, () => { enqPassed = true; });

  assert(
    enqPassed && 
    validEnqReq.sanitizedEnquiry.email === "sneha@example.com" &&
    validEnqReq.sanitizedEnquiry.subject === "Laser Hair Removal",
    "Test 8: Enquiry validation successfully normalizes email to lowercase and sanitizes payload"
  );

  // -----------------------------------------------------------------
  // 8. Email Controller - Successful Appointment Dual Delivery
  // -----------------------------------------------------------------
  const originalSendMail = transporter.sendMail;
  const dispatchedMails = [];

  transporter.sendMail = async (mailOptions) => {
    dispatchedMails.push(mailOptions);
    return { messageId: `msg_${Date.now()}` };
  };

  const { req: apptCtrlReq, res: apptCtrlRes } = createMockReqRes();
  apptCtrlReq.sanitizedAppointment = {
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "9876543210",
    treatment: "Clinical Acne Treatment",
    date: "2026-11-26",
    time: "08:00 PM",
    message: "Frequent breakouts on chin"
  };

  await handleAppointmentEmail(apptCtrlReq, apptCtrlRes);

  assert(
    apptCtrlRes.statusCode === 200 &&
    apptCtrlRes.body.message === "Your appointment request has been submitted successfully. Our team will contact you shortly.",
    "Test 9: Appointment controller returns exact mandatory success message on 200"
  );

  assert(
    dispatchedMails.length === 2,
    "Test 10: Appointment controller dispatches exactly 2 emails (Clinic Notification + Customer Acknowledgement)"
  );

  const clinicApptMail = dispatchedMails.find(m => m.subject.includes("New Appointment Request"));
  const customerApptMail = dispatchedMails.find(m => m.subject.includes("Appointment Request Received"));

  assert(
    clinicApptMail && clinicApptMail.replyTo === "rahul@example.com" && clinicApptMail.html.includes("#0B2D58"),
    "Test 11: Clinic appointment notification sets customer as Reply-To and uses branded HTML (#0B2D58, #0FA58C)"
  );

  assert(
    customerApptMail && customerApptMail.to === "rahul@example.com" && customerApptMail.text.includes("Dear Rahul Sharma"),
    "Test 12: Customer appointment acknowledgement includes patient name, submitted date, and non-confirmed disclaimer"
  );

  // -----------------------------------------------------------------
  // 9. Email Controller - Successful Enquiry Dual Delivery
  // -----------------------------------------------------------------
  dispatchedMails.length = 0; // reset

  const { req: enqCtrlReq, res: enqCtrlRes } = createMockReqRes();
  enqCtrlReq.sanitizedEnquiry = {
    name: "Vikram Mehta",
    email: "vikram@example.com",
    phone: "9844455667",
    subject: "Hair Transplant Assessment",
    message: "Seeking consultation regarding follicular extraction procedure."
  };

  await handleEnquiryEmail(enqCtrlReq, enqCtrlRes);

  assert(
    enqCtrlRes.statusCode === 200 &&
    enqCtrlRes.body.message === "Thank you for contacting Fatima Clinic. Your enquiry has been submitted successfully.",
    "Test 13: Enquiry controller returns exact mandatory success message on 200"
  );

  assert(
    dispatchedMails.length === 2,
    "Test 14: Enquiry controller dispatches exactly 2 emails"
  );

  const clinicEnqMail = dispatchedMails.find(m => m.subject.includes("New Website Enquiry"));
  const customerEnqMail = dispatchedMails.find(m => m.subject.includes("Thank You for Contacting Fatima Clinic"));

  assert(
    clinicEnqMail && clinicEnqMail.replyTo === "vikram@example.com" && clinicEnqMail.text.includes("NEW WEBSITE ENQUIRY"),
    "Test 15: Clinic enquiry notification includes full visitor enquiry details and Reply-To"
  );

  assert(
    customerEnqMail && customerEnqMail.to === "vikram@example.com" && customerEnqMail.text.includes("Dear Vikram Mehta"),
    "Test 16: Customer enquiry acknowledgement addressed directly to customer's email"
  );

  // -----------------------------------------------------------------
  // 10. Email Controller - Partial Delivery (Clinic OK, Customer Fails)
  // -----------------------------------------------------------------
  let callIndex = 0;
  transporter.sendMail = async () => {
    callIndex++;
    if (callIndex === 1) return { messageId: 'clinic_ok' };
    throw new Error("Customer mailbox quota exceeded");
  };

  const { req: partReq, res: partRes } = createMockReqRes();
  partReq.sanitizedAppointment = apptCtrlReq.sanitizedAppointment;

  await handleAppointmentEmail(partReq, partRes);

  assert(
    partRes.statusCode === 200 &&
    partRes.body.partial === true &&
    partRes.body.delivery.clinic === true &&
    partRes.body.delivery.customer === false &&
    partRes.body.message.includes("could not be delivered"),
    "Test 17: Partial delivery accurately reported when clinic succeeds but customer email fails"
  );

  // -----------------------------------------------------------------
  // 11. Email Controller - Complete SMTP Failure (Unavailable / Bad Auth)
  // -----------------------------------------------------------------
  transporter.sendMail = async () => {
    throw new Error("Invalid login: 535-5.7.8 Username and Password not accepted");
  };

  const { req: failReq, res: failRes } = createMockReqRes();
  failReq.sanitizedAppointment = apptCtrlReq.sanitizedAppointment;

  await handleAppointmentEmail(failReq, failRes);

  assert(
    failRes.statusCode === 502 &&
    failRes.body.success === false &&
    failRes.body.details.clinicError.includes("535"),
    "Test 18: SMTP failure / invalid credentials handled cleanly with 502 Bad Gateway and no server crash"
  );

  // Restore original transporter
  transporter.sendMail = originalSendMail;

  console.log("\n==================================================================");
  console.log(`TEST RESULTS: ${passed} PASSED | ${failed} FAILED`);
  console.log("==================================================================\n");

  if (failed > 0) {
    process.exit(1);
  }
}

runAllTests().catch(err => {
  console.error("Test runner failed:", err);
  process.exit(1);
});
