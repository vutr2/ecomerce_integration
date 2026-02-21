import crypto from 'crypto';

const VNP_HASH_SECRET = process.env.VNP_HASH_SECRET;

function verifySignature(searchParams) {
  const receivedHash = searchParams.get('vnp_SecureHash');
  const params = {};
  for (const [key, value] of searchParams.entries()) {
    if (key !== 'vnp_SecureHash' && key !== 'vnp_SecureHashType') {
      params[key] = value;
    }
  }

  const signData = Object.keys(params)
    .sort()
    .map((k) => `${k}=${encodeURIComponent(params[k]).replace(/%20/g, '+')}`)
    .join('&');

  const expectedHash = crypto
    .createHmac('sha512', VNP_HASH_SECRET || '')
    .update(Buffer.from(signData, 'utf-8'))
    .digest('hex');

  return expectedHash === receivedHash;
}

function ipnResponse(code, message) {
  return Response.json({ RspCode: code, Message: message }, { status: 200 });
}

// VNPay gọi IPN qua GET hoặc POST
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    if (!verifySignature(searchParams)) {
      console.error('[IPN] Invalid signature');
      return ipnResponse('97', 'Invalid signature');
    }

    const responseCode = searchParams.get('vnp_ResponseCode');
    const transactionStatus = searchParams.get('vnp_TransactionStatus');
    const txnRef = searchParams.get('vnp_TxnRef');
    const amount = Number(searchParams.get('vnp_Amount')) / 100;

    console.log('[IPN] Received:', { txnRef, responseCode, transactionStatus, amount });

    if (responseCode === '00' && transactionStatus === '00') {
      // TODO: cập nhật database — nâng cấp plan cho user theo txnRef
      console.log('[IPN] Payment success:', txnRef);
    } else {
      console.log('[IPN] Payment failed:', { txnRef, responseCode });
    }

    // VNPay yêu cầu luôn trả về RspCode 00 để xác nhận đã nhận IPN
    return ipnResponse('00', 'Confirm Success');
  } catch (err) {
    console.error('[IPN] Error:', err);
    return ipnResponse('99', 'Unknown error');
  }
}

export async function POST(request) {
  return GET(request);
}
