const Razorpay = require("razorpay");

function testPaymentConfig() {
  const keyId = process.env.RAZORPAY_KEY;
  const secret = process.env.RAZORPAY_SECRET;
  if (process.env.RAZORPAY_ENABLED !== "true" || !keyId?.startsWith("rzp_test_") || !secret) {
    return null;
  }
  return { key_id: keyId, key_secret: secret };
}

exports.requireTestPayments = (_req, res, next) => {
  if (!testPaymentConfig()) {
    return res.status(503).json({ success: false, message: "Test payments are disabled" });
  }
  next();
};

exports.paymentClient = () => new Razorpay(testPaymentConfig());
