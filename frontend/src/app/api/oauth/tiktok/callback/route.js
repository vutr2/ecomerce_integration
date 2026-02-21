import { getAccessToken, getShops } from '@/lib/tiktok';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const code = searchParams.get('code');

  if (!code) {
    const error = searchParams.get('error') || 'no_code';
    return Response.redirect(`${APP_URL}/settings?tiktok=error&reason=${error}`);
  }

  try {
    // Đổi code lấy access token
    const tokenData = await getAccessToken(code);
    const { access_token, expires_in, seller_id } = tokenData;

    // Lấy danh sách shop
    const shopsData = await getShops(access_token);
    const shops = shopsData?.shop_list || [];

    // TODO: lưu token vào database theo user
    // Hiện tại log ra để test, sau tích hợp Supabase thì lưu vào đây
    console.log('[TikTok OAuth] Connected:', {
      seller_id,
      expires_in,
      shops: shops.map((s) => ({ id: s.shop_id, name: s.shop_name })),
    });

    // Redirect về settings với thông báo thành công
    return Response.redirect(
      `${APP_URL}/settings?tiktok=success&shop=${encodeURIComponent(shops[0]?.shop_name || 'TikTok Shop')}`
    );
  } catch (err) {
    console.error('[TikTok OAuth] Error:', err.message);
    return Response.redirect(`${APP_URL}/settings?tiktok=error&reason=${encodeURIComponent(err.message)}`);
  }
}
