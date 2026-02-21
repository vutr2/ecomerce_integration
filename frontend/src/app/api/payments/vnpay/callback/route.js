import crypto from 'crypto';

const VNP_HASH_SECRET = process.env.VNP_HASH_SECRET;

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // Collect all vnp_ params except vnp_SecureHash and vnp_SecureHashType
  const params = {};
  for (const [key, value] of searchParams.entries()) {
    if (key !== 'vnp_SecureHash' && key !== 'vnp_SecureHashType') {
      params[key] = value;
    }
  }

  const receivedHash = searchParams.get('vnp_SecureHash');
  const responseCode = searchParams.get('vnp_ResponseCode');
  const txnRef = searchParams.get('vnp_TxnRef');
  const amount = searchParams.get('vnp_Amount');

  // Verify signature
  const sortedKeys = Object.keys(params).sort();
  const signData = sortedKeys
    .map((k) => `${k}=${encodeURIComponent(params[k]).replace(/%20/g, '+')}`)
    .join('&');

  const hmac = crypto.createHmac('sha512', VNP_HASH_SECRET || '');
  const expectedHash = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');

  const isValid = expectedHash === receivedHash;
  const isSuccess = responseCode === '00' && isValid;

  // Extract planId from txnRef (format: timestamp_planId)
  const planId = txnRef?.split('_').slice(1).join('_') || '';

  const redirectBase = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const status = isSuccess ? 'success' : 'failed';
  const redirectUrl = `${redirectBase}/vnpay/return?status=${status}&planId=${planId}&amount=${amount}&code=${responseCode}`;

  return Response.redirect(redirectUrl);
}
