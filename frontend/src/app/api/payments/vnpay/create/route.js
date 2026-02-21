import crypto from 'crypto';

const VNP_TMN_CODE = process.env.VNP_TMN_CODE;
const VNP_HASH_SECRET = process.env.VNP_HASH_SECRET;
const VNP_URL = process.env.VNP_URL || 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html';
const VNP_RETURN_URL = process.env.VNP_RETURN_URL || 'http://localhost:3000/api/payments/vnpay/callback';

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded ? forwarded.split(',')[0].trim() : '127.0.0.1';
}

function formatDate(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getFullYear().toString() +
    pad(date.getMonth() + 1) +
    pad(date.getDate()) +
    pad(date.getHours()) +
    pad(date.getMinutes()) +
    pad(date.getSeconds())
  );
}

export async function POST(request) {
  try {
    const { planId, planName, amount } = await request.json();

    if (!VNP_TMN_CODE || !VNP_HASH_SECRET) {
      return Response.json(
        { error: 'VNPay chưa được cấu hình. Kiểm tra VNP_TMN_CODE và VNP_HASH_SECRET trong .env.local' },
        { status: 500 }
      );
    }

    const now = new Date();
    const vnpAmount = amount * 100; // VNPay dùng đơn vị x100
    const txnRef = `${Date.now()}_${planId}`;

    const params = {
      vnp_Version: '2.1.0',
      vnp_Command: 'pay',
      vnp_TmnCode: VNP_TMN_CODE,
      vnp_Amount: vnpAmount,
      vnp_CurrCode: 'VND',
      vnp_TxnRef: txnRef,
      vnp_OrderInfo: `Nang cap goi ${planName}`,
      vnp_OrderType: 'other',
      vnp_Locale: 'vn',
      vnp_ReturnUrl: VNP_RETURN_URL,
      vnp_IpAddr: getClientIp(request),
      vnp_CreateDate: formatDate(now),
    };

    const sortedKeys = Object.keys(params).sort();
    const signData = sortedKeys
      .map((k) => `${k}=${encodeURIComponent(params[k]).replace(/%20/g, '+')}`)
      .join('&');

    const secureHash = crypto
      .createHmac('sha512', VNP_HASH_SECRET)
      .update(Buffer.from(signData, 'utf-8'))
      .digest('hex');

    const paymentUrl = `${VNP_URL}?${signData}&vnp_SecureHash=${secureHash}`;

    return Response.json({ paymentUrl, txnRef });
  } catch (err) {
    console.error('[VNPay] create error:', err);
    return Response.json({ error: 'Không thể tạo link thanh toán' }, { status: 500 });
  }
}
