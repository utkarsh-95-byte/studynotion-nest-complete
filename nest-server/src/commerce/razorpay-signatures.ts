import { createHmac, timingSafeEqual } from 'node:crypto';

function matches(secret: string, message: Buffer | string, signature: unknown): boolean {
  if (!secret || typeof signature !== 'string' || !/^[0-9a-f]{64}$/i.test(signature)) return false;
  const expected = createHmac('sha256', secret).update(message).digest();
  return timingSafeEqual(expected, Buffer.from(signature, 'hex'));
}

// Call with the order ID fetched from the authenticated owner's stored checkout.
export function verifyCheckoutSignature(secret: string, storedOrderId: string, paymentId: string, signature: unknown) {
  if (!/^order_[a-zA-Z0-9]+$/.test(storedOrderId) || !/^pay_[a-zA-Z0-9]+$/.test(paymentId)) return false;
  return matches(secret, storedOrderId + '|' + paymentId, signature);
}

// Authenticate the original bytes before decoding event fields. The caller owns key rotation and event binding.
export function verifyWebhookSignature(secret: string, rawBody: Buffer, signature: unknown) {
  return rawBody.length > 0 && rawBody.length <= 64 * 1024 && matches(secret, rawBody, signature);
}
