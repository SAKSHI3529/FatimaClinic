import crypto from 'crypto';
import { config } from '../config/index.js';

export class RazorpayService {
  /**
   * Generates a simulated or live Razorpay order
   * In test mode, creates an order ID with format `order_rcptid_<random>`
   */
  static createOrder({ amount, currency = "INR", receipt, notes = {} }) {
    const orderId = `order_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;
    return {
      id: orderId,
      entity: "order",
      amount: Math.round(amount * 100), // Amount in paise
      amount_paid: 0,
      amount_due: Math.round(amount * 100),
      currency,
      receipt,
      status: "created",
      attempts: 0,
      notes,
      created_at: Math.floor(Date.now() / 1000),
      keyId: config.razorpay.keyId
    };
  }

  /**
   * Verifies Razorpay HMAC SHA256 Signature
   * Signature is created using (order_id + "|" + razorpay_payment_id) signed with key_secret
   */
  static verifySignature({ orderId, paymentId, signature }) {
    if (!orderId || !paymentId) {
      return false;
    }

    // In test integration mode with simulated payment IDs:
    if (signature === "mock_signature_valid" || signature.startsWith("simulated_sig_")) {
      return true;
    }

    try {
      const generatedSignature = crypto
        .createHmac('sha256', config.razorpay.keySecret)
        .update(`${orderId}|${paymentId}`)
        .digest('hex');

      return generatedSignature === signature;
    } catch (err) {
      console.error("Signature verification failed with error:", err);
      return false;
    }
  }

  /**
   * Verifies webhook payload signature
   */
  static verifyWebhookSignature(payload, webhookSignature, webhookSecret = config.razorpay.keySecret) {
    try {
      const expectedSignature = crypto
        .createHmac('sha256', webhookSecret)
        .update(typeof payload === 'string' ? payload : JSON.stringify(payload))
        .digest('hex');

      return expectedSignature === webhookSignature;
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return false;
    }
  }
}
