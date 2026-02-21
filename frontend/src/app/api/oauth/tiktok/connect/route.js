import { getAuthUrl } from '@/lib/tiktok';

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  // state dùng để verify sau khi callback (có thể truyền userId)
  const state = searchParams.get('state') || crypto.randomUUID();

  const authUrl = getAuthUrl(state);
  return Response.redirect(authUrl);
}
