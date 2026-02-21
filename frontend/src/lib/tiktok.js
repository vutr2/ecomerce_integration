const APP_KEY = process.env.TIKTOK_APP_KEY;
const APP_SECRET = process.env.TIKTOK_APP_SECRETE;
const REDIRECT_URI = `${process.env.NEXT_PUBLIC_APP_URL}/api/oauth/tiktok/callback`;

const BASE_URL = 'https://open-api.tiktokglobalshop.com';
const AUTH_URL = 'https://auth.tiktok-shops.com/oauth/authorize';
const TOKEN_URL = 'https://auth.tiktok-shops.com/api/v2/token/get';
const REFRESH_URL = 'https://auth.tiktok-shops.com/api/v2/token/refresh';

// Tạo URL để redirect user sang TikTok OAuth
export function getAuthUrl(state = '') {
  const params = new URLSearchParams({
    app_key: APP_KEY,
    redirect_uri: REDIRECT_URI,
    state,
  });
  return `${AUTH_URL}?${params.toString()}`;
}

// Đổi auth code lấy access token
export async function getAccessToken(code) {
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      app_key: APP_KEY,
      app_secret: APP_SECRET,
      auth_code: code,
      grant_type: 'authorized_code',
    }),
  });
  const data = await res.json();
  if (data.code !== 0) throw new Error(data.message || 'Failed to get access token');
  return data.data; // { access_token, refresh_token, expires_in, ... }
}

// Refresh access token khi hết hạn
export async function refreshAccessToken(refreshToken) {
  const res = await fetch(REFRESH_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      app_key: APP_KEY,
      app_secret: APP_SECRET,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  });
  const data = await res.json();
  if (data.code !== 0) throw new Error(data.message || 'Failed to refresh token');
  return data.data;
}

// Helper: gọi TikTok Shop API với access token
export async function tiktokRequest({ method = 'GET', path, accessToken, shopId, body }) {
  const url = `${BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    'x-tts-access-token': accessToken,
  };
  if (shopId) headers['shop-id'] = shopId;

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (data.code !== 0) throw new Error(data.message || `TikTok API error: ${data.code}`);
  return data.data;
}

// Lấy danh sách shop của seller
export async function getShops(accessToken) {
  return tiktokRequest({
    path: '/api/shop/get_authorized_shop',
    accessToken,
  });
}

// Lấy danh sách đơn hàng
export async function getOrders(accessToken, shopId, params = {}) {
  const query = new URLSearchParams({
    page_size: params.pageSize || 20,
    sort_field: 'create_time',
    sort_order: 'DESC',
    ...params,
  });
  return tiktokRequest({
    path: `/api/orders/search?${query}`,
    accessToken,
    shopId,
  });
}

// Lấy chi tiết đơn hàng
export async function getOrderDetail(accessToken, shopId, orderId) {
  return tiktokRequest({
    path: `/api/orders/detail/query?order_id_list=${orderId}`,
    accessToken,
    shopId,
  });
}

// Lấy danh sách sản phẩm
export async function getProducts(accessToken, shopId, params = {}) {
  const query = new URLSearchParams({
    page_size: params.pageSize || 20,
    ...params,
  });
  return tiktokRequest({
    path: `/api/products/search?${query}`,
    accessToken,
    shopId,
  });
}

// Lấy thống kê doanh thu (Finance)
export async function getFinanceStats(accessToken, shopId, startDate, endDate) {
  const query = new URLSearchParams({
    start_date: startDate, // YYYY-MM-DD
    end_date: endDate,
  });
  return tiktokRequest({
    path: `/api/finance/settlement/list?${query}`,
    accessToken,
    shopId,
  });
}
