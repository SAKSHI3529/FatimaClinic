import { transporter } from '../config/mailer.js';
import { escapeHtml } from '../middleware/validation.js';

// Clinic Details
const CLINIC_INFO = {
  name: "Fatima's General & Laser Skin Hair Clinic",
  shortName: "Fatima Clinic",
  tagline: "CONSULTATION | TREATMENT | CARE",
  address: "Shop No. 1, Meadows Park CHS, Aqsa Masjid Road, Shastri Nagar, Jogeshwari West, Mumbai – 400102",
  phone: "8082569045 | 9892326765",
  email: "care@fatimaclinic.com"
};

// Base email wrapper matching Fatima Clinic design tokens
const renderEmailWrapper = (contentHtml) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F3FAFA; margin: 0; padding: 20px; color: #344054; }
    .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #A7E7DD; box-shadow: 0 4px 12px rgba(11, 45, 88, 0.05); }
    .header { background-color: #0B2D58; padding: 24px 30px; text-align: center; border-bottom: 4px solid #0FA58C; }
    .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: 0.5px; }
    .header p { color: #A7E7DD; margin: 6px 0 0; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600; }
    .body { padding: 30px; }
    .card { background-color: #F3FAFA; border: 1px solid #A7E7DD; border-radius: 12px; padding: 18px 20px; margin: 18px 0; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.5px; color: #667085; font-weight: 600; margin-bottom: 3px; }
    .value { font-size: 14px; color: #0B2D58; font-weight: 600; margin-bottom: 12px; }
    .value:last-child { margin-bottom: 0; }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; background-color: #0FA58C; color: #ffffff; font-size: 12px; font-weight: 600; margin-bottom: 15px; }
    .notice { background-color: #FEF3C7; border: 1px solid #FCD34D; color: #92400E; padding: 12px 16px; border-radius: 8px; font-size: 12px; line-height: 1.5; margin: 20px 0; }
    .footer { background-color: #0B2D58; padding: 20px 30px; text-align: center; font-size: 11px; color: #98A2B3; line-height: 1.6; border-top: 1px solid #16437E; }
    .footer strong { color: #ffffff; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>${CLINIC_INFO.shortName}</h1>
      <p>${CLINIC_INFO.tagline}</p>
    </div>
    <div class="body">
      ${contentHtml}
    </div>
    <div class="footer">
      <strong>${CLINIC_INFO.name}</strong><br>
      ${CLINIC_INFO.address}<br>
      Helpline: ${CLINIC_INFO.phone} | ${CLINIC_INFO.email}
    </div>
  </div>
</body>
</html>
`;

/**
 * POST /api/email/appointment
 * Sends:
 * 1. Clinic notification to CLINIC_RECEIVER_EMAIL (with Reply-To = customer's email)
 * 2. Customer acknowledgement to patient email
 */
export const handleAppointmentEmail = async (req, res) => {
  const { name, email, phone, treatment, date, time, message } = req.sanitizedAppointment;

  const clinicReceiver = process.env.CLINIC_RECEIVER_EMAIL || 'care@fatimaclinic.com';
  const senderUser = process.env.GMAIL_USER || clinicReceiver;

  // 1. Clinic Notification Email
  const clinicSubject = `New Appointment Request – Fatima Clinic`;
  const clinicText = `
NEW APPOINTMENT REQUEST

A customer has submitted an appointment request through the Fatima Clinic website.

PATIENT DETAILS
Name: ${name}
Email: ${email}
Phone: ${phone}

APPOINTMENT DETAILS
Treatment: ${treatment}
Preferred Date: ${date}
Preferred Time: ${time}

Additional Message:
${message || 'None provided'}

Please contact the patient to confirm the requested appointment.
  `.trim();

  const clinicHtml = renderEmailWrapper(`
    <span class="badge">New Appointment Request</span>
    <h2 style="color: #0B2D58; margin: 0 0 10px; font-size: 18px;">Appointment Request Details</h2>
    <p style="font-size: 13px; color: #667085; line-height: 1.5; margin: 0 0 15px;">
      A customer has submitted an appointment request through the Fatima Clinic website.
    </p>

    <div class="card">
      <div style="font-size: 12px; font-weight: 700; color: #0FA58C; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;">
        Patient Details
      </div>
      <div class="label">Patient Name</div>
      <div class="value">${escapeHtml(name)}</div>

      <div class="label">Email Address</div>
      <div class="value">${escapeHtml(email)}</div>

      <div class="label">Phone Number</div>
      <div class="value">${escapeHtml(phone)}</div>
    </div>

    <div class="card">
      <div style="font-size: 12px; font-weight: 700; color: #0FA58C; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;">
        Appointment Details
      </div>
      <div class="label">Selected Treatment</div>
      <div class="value">${escapeHtml(treatment)}</div>

      <div class="label">Preferred Date</div>
      <div class="value">${escapeHtml(date)}</div>

      <div class="label">Preferred Time Slot</div>
      <div class="value">${escapeHtml(time)}</div>

      <div class="label">Additional Message</div>
      <div class="value" style="font-weight: 400; color: #344054;">
        ${escapeHtml(message) || '<em>None provided</em>'}
      </div>
    </div>

    <p style="font-size: 13px; font-weight: 600; color: #0B2D58; margin: 20px 0 0;">
      Please contact the patient to confirm the requested appointment.
    </p>
  `);

  // 2. Customer Acknowledgement Email
  const customerSubject = `Appointment Request Received – Fatima Clinic`;
  const customerText = `
Dear ${name},

Thank you for choosing Fatima Clinic.

We have successfully received your appointment request.

Your submitted details:
Treatment: ${treatment}
Preferred Date: ${date}
Preferred Time: ${time}

Our team will contact you to confirm your appointment.

Please note that this is an appointment request acknowledgement, not a confirmed appointment.

Thank you,
Fatima Clinic Team
  `.trim();

  const customerHtml = renderEmailWrapper(`
    <span class="badge">Request Received</span>
    <h2 style="color: #0B2D58; margin: 0 0 10px; font-size: 18px;">Dear ${escapeHtml(name)},</h2>
    <p style="font-size: 13px; color: #344054; line-height: 1.6; margin: 0 0 15px;">
      Thank you for choosing <strong>Fatima Clinic</strong>. We have successfully received your appointment request.
    </p>

    <div class="card">
      <div style="font-size: 12px; font-weight: 700; color: #0FA58C; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 10px;">
        Your Submitted Details
      </div>
      <div class="label">Treatment</div>
      <div class="value">${escapeHtml(treatment)}</div>

      <div class="label">Preferred Date</div>
      <div class="value">${escapeHtml(date)}</div>

      <div class="label">Preferred Time</div>
      <div class="value">${escapeHtml(time)}</div>
    </div>

    <div class="notice">
      <strong>Important Note:</strong> This email is an appointment request acknowledgement, not a confirmed appointment. Our clinical desk will contact you via phone/WhatsApp to confirm availability.
    </div>

    <p style="font-size: 13px; color: #344054; line-height: 1.6; margin: 15px 0 0;">
      Our team will contact you shortly to confirm your appointment.<br><br>
      Thank you,<br>
      <strong>Fatima Clinic Team</strong>
    </p>
  `);

  let clinicEmailSent = false;
  let customerEmailSent = false;
  let clinicError = null;
  let customerError = null;

  // Send Clinic Notification
  try {
    await transporter.sendMail({
      from: `"Fatima Clinic Web Desk" <${senderUser}>`,
      to: clinicReceiver,
      replyTo: email,
      subject: clinicSubject,
      text: clinicText,
      html: clinicHtml
    });
    clinicEmailSent = true;
  } catch (err) {
    clinicError = err.message;
    console.error("[Email Controller] Clinic notification send error:", err);
  }

  // Send Customer Acknowledgement
  try {
    await transporter.sendMail({
      from: `"Fatima Clinic" <${senderUser}>`,
      to: email,
      replyTo: clinicReceiver,
      subject: customerSubject,
      text: customerText,
      html: customerHtml
    });
    customerEmailSent = true;
  } catch (err) {
    customerError = err.message;
    console.error("[Email Controller] Customer acknowledgement send error:", err);
  }

  // Handle results strictly and report partial failure accurately
  if (!clinicEmailSent && !customerEmailSent) {
    return res.status(502).json({
      success: false,
      message: "Unable to deliver appointment notification to clinic via SMTP. Please call the clinic directly.",
      details: { clinicError, customerError }
    });
  }

  if (clinicEmailSent && !customerEmailSent) {
    return res.status(200).json({
      success: true,
      partial: true,
      message: "Your appointment request has been submitted successfully to our clinic, but the acknowledgement email to your address could not be delivered.",
      delivery: { clinic: true, customer: false, customerError }
    });
  }

  return res.status(200).json({
    success: true,
    message: "Your appointment request has been submitted successfully. Our team will contact you shortly.",
    delivery: { clinic: true, customer: true }
  });
};

/**
 * POST /api/email/enquiry
 * Sends:
 * 1. Clinic notification to CLINIC_RECEIVER_EMAIL (with Reply-To = customer's email)
 * 2. Customer acknowledgement to customer's email
 */
export const handleEnquiryEmail = async (req, res) => {
  const { name, email, phone, subject, message } = req.sanitizedEnquiry;

  const clinicReceiver = process.env.CLINIC_RECEIVER_EMAIL || 'care@fatimaclinic.com';
  const senderUser = process.env.GMAIL_USER || clinicReceiver;

  // 1. Clinic Notification
  const clinicSubject = `New Website Enquiry – Fatima Clinic`;
  const clinicText = `
NEW WEBSITE ENQUIRY

Name: ${name}
Email: ${email}
Phone: ${phone}
Subject: ${subject}

Message:
${message}

Please respond to the customer.
  `.trim();

  const clinicHtml = renderEmailWrapper(`
    <span class="badge">New Website Enquiry</span>
    <h2 style="color: #0B2D58; margin: 0 0 10px; font-size: 18px;">Customer Enquiry Submission</h2>
    <p style="font-size: 13px; color: #667085; line-height: 1.5; margin: 0 0 15px;">
      A visitor has submitted a new enquiry via the Fatima Clinic contact form.
    </p>

    <div class="card">
      <div class="label">Name</div>
      <div class="value">${escapeHtml(name)}</div>

      <div class="label">Email Address</div>
      <div class="value">${escapeHtml(email)}</div>

      <div class="label">Phone Number</div>
      <div class="value">${escapeHtml(phone)}</div>

      <div class="label">Subject / Area of Concern</div>
      <div class="value">${escapeHtml(subject)}</div>

      <div class="label">Message</div>
      <div class="value" style="font-weight: 400; color: #344054; white-space: pre-wrap;">${escapeHtml(message)}</div>
    </div>

    <p style="font-size: 13px; font-weight: 600; color: #0B2D58; margin: 20px 0 0;">
      Please respond to the customer.
    </p>
  `);

  // 2. Customer Acknowledgement
  const customerSubject = `Thank You for Contacting Fatima Clinic`;
  const customerText = `
Dear ${name},

Thank you for contacting Fatima Clinic.

We have received your enquiry successfully.

Our team will review your message and get back to you.

Regards,
Fatima Clinic Team
  `.trim();

  const customerHtml = renderEmailWrapper(`
    <span class="badge">Enquiry Received</span>
    <h2 style="color: #0B2D58; margin: 0 0 10px; font-size: 18px;">Dear ${escapeHtml(name)},</h2>
    <p style="font-size: 13px; color: #344054; line-height: 1.6; margin: 0 0 15px;">
      Thank you for contacting <strong>Fatima Clinic</strong>. We have received your enquiry successfully.
    </p>

    <div class="card">
      <div class="label">Enquiry Topic</div>
      <div class="value">${escapeHtml(subject)}</div>
      <div class="label">Your Submitted Message</div>
      <div class="value" style="font-weight: 400; color: #344054; font-style: italic;">
        "${escapeHtml(message)}"
      </div>
    </div>

    <p style="font-size: 13px; color: #344054; line-height: 1.6; margin: 15px 0 0;">
      Our medical desk and patient care team will review your message and get back to you promptly.<br><br>
      Regards,<br>
      <strong>Fatima Clinic Team</strong>
    </p>
  `);

  let clinicEmailSent = false;
  let customerEmailSent = false;
  let clinicError = null;
  let customerError = null;

  // Send Clinic Notification
  try {
    await transporter.sendMail({
      from: `"Fatima Clinic Web Desk" <${senderUser}>`,
      to: clinicReceiver,
      replyTo: email,
      subject: clinicSubject,
      text: clinicText,
      html: clinicHtml
    });
    clinicEmailSent = true;
  } catch (err) {
    clinicError = err.message;
    console.error("[Email Controller] Clinic enquiry notification send error:", err);
  }

  // Send Customer Acknowledgement
  try {
    await transporter.sendMail({
      from: `"Fatima Clinic" <${senderUser}>`,
      to: email,
      replyTo: clinicReceiver,
      subject: customerSubject,
      text: customerText,
      html: customerHtml
    });
    customerEmailSent = true;
  } catch (err) {
    customerError = err.message;
    console.error("[Email Controller] Customer enquiry acknowledgement send error:", err);
  }

  // Handle results strictly
  if (!clinicEmailSent && !customerEmailSent) {
    return res.status(502).json({
      success: false,
      message: "Unable to deliver enquiry to clinic via SMTP. Please contact the clinic directly via phone or WhatsApp.",
      details: { clinicError, customerError }
    });
  }

  if (clinicEmailSent && !customerEmailSent) {
    return res.status(200).json({
      success: true,
      partial: true,
      message: "Thank you for contacting Fatima Clinic. Your enquiry has been received by our clinic, but the acknowledgement email to your address could not be delivered.",
      delivery: { clinic: true, customer: false, customerError }
    });
  }

  return res.status(200).json({
    success: true,
    message: "Thank you for contacting Fatima Clinic. Your enquiry has been submitted successfully.",
    delivery: { clinic: true, customer: true }
  });
};
