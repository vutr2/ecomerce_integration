import crypto from 'crypto';

const PARTNER_ID = Number(process.env.SHOPEE_PARTNER_ID);
const PARTNER_KEY = process.env.SHOPEE_PARTNER_KEY;
const REDIRECT_URI = `${process.env.NEXT_PUBLIC_APP_URL}/api/oauth/shopee/callback`;

const BASE_URL = 'https://partner.shopeemobile.com'; // production
// const BASE_URL = 'https://partner.test-stable.shopeemobile.com'; // sandbox

// Tạo chữ ký HMAC-SHA256 cho Shopee API
function sign(path, timestamp, accessToken = '', shopId = 0) {
  const baseStr = shopId
    ? `${PARTNER_ID}${path}${timestamp}${accessToken}${shopId}`
    : `${PARTNER_ID}${path}${timestamp}`;
  return crypto.createHmac('sha256', PARTNER_KEY).update(baseStr).digest('hex');
}

// Tạo URL để redirect user sang Shopee OAuth
export function getAuthUrl() {
  const timestamp = Math.floor(Date.now() / 1000);
  const path = '/api/v2/shop/auth_partner';
  const signature = sign(path, timestamp);

  const params = new URLSearchParams({
    partner_id: PARTNER_ID,
    timestamp,
    sign: signature,
    redirect: REDIRECT_URI,
  });

  return `${BASE_URL}${path}?${params.toString()}`;
}

// Đổi auth code lấy access token
export async function getAccessToken(code, shopId) {
  const timestamp = Math.floor(Date.now() / 1000);
  const path = '/api/v2/auth/token/get';
  const signature = sign(path, timestamp);

  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      code,
      shop_id: Number(shopId),
      partner_id: PARTNER_ID,
      timestamp,
      sign: signature,
    }),
  });

  const data = await res.json();
  if (data.error) throw new Error(data.message || data.error);
  return data; // { access_token, refresh_token, expire_in, shop_id, ... }
}

// Refresh access token
export async function refreshAccessToken(refreshToken, shopId) {
  const timestamp = Math.floor(Date.now() / 1000);
  const path = '/api/v2/auth/access_token/get';
  const signature = sign(path, timestamp);

  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      refresh_token: refreshToken,
      shop_id: Number(shopId),
      partner_id: PARTNER_ID,
      timestamp,
      sign: signature,
    }),
  });

  const data = await res.json();
  if (data.error) throw new Error(data.message || data.error);
  return data;
}

// Helper: gọi Shopee API với chữ ký
export async function shopeeRequest({ method = 'GET', path, accessToken, shopId, body, queryParams = {} }) {
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = sign(path, timestamp, accessToken, shopId);

  const params = new URLSearchParams({
    partner_id: PARTNER_ID,
    timestamp,
    sign: signature,
    access_token: accessToken,
    shop_id: shopId,
    ...queryParams,
  });

  const url = `${BASE_URL}${path}?${params.toString()}`;
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (data.error && data.error !== '') throw new Error(data.message || data.error);
  return data.response || data;
}

// Lấy thông tin shop
export async function getShopInfo(accessToken, shopId) {
  return shopeeRequest({
    path: '/api/v2/shop/get_shop_info',
    accessToken,
    shopId,
  });
}

// Lấy danh sách đơn hàng
export async function getOrders(accessToken, shopId, params = {}) {
  const timeFrom = params.timeFrom || Math.floor(Date.now() / 1000) - 30 * 24 * 3600;
  const timeTo = params.timeTo || Math.floor(Date.now() / 1000);

  return shopeeRequest({
    path: '/api/v2/order/get_order_list',
    accessToken,
    shopId,
    queryParams: {
      time_range_field: 'create_time',
      time_from: timeFrom,
      time_to: timeTo,
      page_size: params.pageSize || 20,
      order_status: params.orderStatus || 'ALL',
      response_optional_fields: 'order_status,total_amount',
    },
  });
}

// Lấy chi tiết đơn hàng
export async function getOrderDetail(accessToken, shopId, orderSnList) {
  return shopeeRequest({
    path: '/api/v2/order/get_order_detail',
    accessToken,
    shopId,
    queryParams: {
      order_sn_list: Array.isArray(orderSnList) ? orderSnList.join(',') : orderSnList,
      response_optional_fields: 'buyer_user_id,buyer_username,estimated_shipping_fee,recipient_address,actual_shipping_fee,goods_to_declare,note,note_update_time,item_list,pay_time,dropshipper,dropshipper_phone,split_up,buyer_cancel_reason,cancel_by,cancel_reason,actual_shipping_fee_confirmed,buyer_cpf_id,fulfillment_flag,pickup_done_time,package_list,shipping_carrier,payment_method,total_amount,buyer_username,invoice_data,no_plastic_packing,order_chargeable_weight_gram',
    },
  });
}

// Lấy danh sách sản phẩm
export async function getProducts(accessToken, shopId, params = {}) {
  return shopeeRequest({
    path: '/api/v2/product/get_item_list',
    accessToken,
    shopId,
    queryParams: {
      offset: params.offset || 0,
      page_size: params.pageSize || 20,
      item_status: params.status || 'NORMAL',
    },
  });
}

// Lấy doanh thu / income
export async function getEscrowList(accessToken, shopId, params = {}) {
  const releaseTimeFrom = params.releaseTimeFrom || Math.floor(Date.now() / 1000) - 30 * 24 * 3600;
  const releaseTimeTo = params.releaseTimeTo || Math.floor(Date.now() / 1000);

  return shopeeRequest({
    path: '/api/v2/payment/get_escrow_list',
    accessToken,
    shopId,
    queryParams: {
      release_time_from: releaseTimeFrom,
      release_time_to: releaseTimeTo,
      page_size: params.pageSize || 20,
    },
  });
}
