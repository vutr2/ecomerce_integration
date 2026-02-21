import { getOrders, getFinanceStats, getProducts } from '@/lib/tiktok';

// TODO: lấy access_token và shop_id từ database theo user đang đăng nhập
// Hiện tại dùng env để test
const TEST_ACCESS_TOKEN = process.env.TIKTOK_ACCESS_TOKEN || '';
const TEST_SHOP_ID = process.env.TIKTOK_SHOP_ID || '';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'orders'; // orders | revenue | products

  if (!TEST_ACCESS_TOKEN || !TEST_SHOP_ID) {
    return Response.json(
      { error: 'TikTok chưa được kết nối. Vào Settings để kết nối TikTok Shop.' },
      { status: 400 }
    );
  }

  try {
    if (type === 'orders') {
      const data = await getOrders(TEST_ACCESS_TOKEN, TEST_SHOP_ID);
      return Response.json({ type: 'orders', data });
    }

    if (type === 'revenue') {
      const today = new Date();
      const startDate = new Date(today);
      startDate.setDate(today.getDate() - 30);
      const fmt = (d) => d.toISOString().split('T')[0];
      const data = await getFinanceStats(TEST_ACCESS_TOKEN, TEST_SHOP_ID, fmt(startDate), fmt(today));
      return Response.json({ type: 'revenue', data });
    }

    if (type === 'products') {
      const data = await getProducts(TEST_ACCESS_TOKEN, TEST_SHOP_ID);
      return Response.json({ type: 'products', data });
    }

    return Response.json({ error: 'type không hợp lệ. Dùng: orders | revenue | products' }, { status: 400 });
  } catch (err) {
    console.error('[TikTok Sync] Error:', err.message);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
