import { getAccessToken, getShopInfo } from '@/lib/shopee';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const code = searchParams.get('code');
  const shopId = searchParams.get('shop_id');

  if (!code || !shopId) {
    const error = searchParams.get('error') || 'no_code';
    return Response.redirect(`${APP_URL}/settings?shopee=error&reason=${error}`);
  }

  try {
    const tokenData = await getAccessToken(code, shopId);
    const { access_token, expire_in } = tokenData;

    const shopInfo = await getShopInfo(access_token, Number(shopId));

    // TODO: luu token vao database theo user
    console.log('[Shopee OAuth] Connected:', {
      shop_id: shopId,
      shop_name: shopInfo?.shop_name,
      expire_in,
    });

    return Response.redirect(
      `${APP_URL}/settings?shopee=success&shop=${encodeURIComponent(shopInfo?.shop_name || 'Shopee Shop')}`
    );
  } catch (err) {
    console.error('[Shopee OAuth] Error:', err.message);
    return Response.redirect(`${APP_URL}/settings?shopee=error&reason=${encodeURIComponent(err.message)}`);
  }
}
