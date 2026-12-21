import { ServiceUnavailableException } from '@nestjs/common';
import Razorpay = require('razorpay');

export function requireTestPayments() {
  const keyId = process.env.RAZORPAY_KEY;
  const secret = process.env.RAZORPAY_SECRET;
  if (process.env.RAZORPAY_ENABLED !== 'true' || !keyId?.startsWith('rzp_test_') || !secret) {
    throw new ServiceUnavailableException('Test payments are disabled');
  }
  return { key_id: keyId, key_secret: secret };
}

export function paymentClient() {
  return new Razorpay(requireTestPayments());
}
