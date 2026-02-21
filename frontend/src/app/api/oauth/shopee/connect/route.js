import { getAuthUrl } from '@/lib/shopee';

export async function GET() {
  const authUrl = getAuthUrl();
  return Response.redirect(authUrl);
}
