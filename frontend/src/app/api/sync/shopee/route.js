import { getOrders, getProducts, getEscrowList } from '@/lib/shopee';

const TEST_ACCESS_TOKEN = process.env.SHOPEE_ACCESS_TOKEN || '';
const TEST_SHOP_ID = Number(process.env.SHOPEE_SHOP_ID || 0);

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'orders'; // orders | revenue | products

  if (!TEST_ACCESS_TOKEN || !TEST_SHOP_ID) {
    return Response.json(
      { error: 'Shopee chua duoc ket noi. Vao Settings de ket noi Shopee Shop.' },
      { status: 400 }
    );
  }

  try {
    if (type === 'orders') {
      const data = await getOrders(TEST_ACCESS_TOKEN, TEST_SHOP_ID);
      return Response.json({ type: 'orders', data });
    }

    if (type === 'revenue') {
      const data = await getEscrowList(TEST_ACCESS_TOKEN, TEST_SHOP_ID);
      return Response.json({ type: 'revenue', data });
    }

    if (type === 'products') {
      const data = await getProducts(TEST_ACCESS_TOKEN, TEST_SHOP_ID);
      return Response.json({ type: 'products', data });
    }

    return Response.json({ error: 'type khong hop le. Dung: orders | revenue | products' }, { status: 400 });
  } catch (err) {
    console.error('[Shopee Sync] Error:', err.message);
    return Response.json({ error: err.message }, { status: 500 });
  }
}
