import { authMiddleware } from '@descope/nextjs-sdk/server';

export default authMiddleware({
  // Redirect unauthenticated users to /login
  redirectUrl: '/login',
  // Routes that don't require authentication
  publicRoutes: ['/', '/login', '/register'],
});

export const config = {
  matcher: [
    // Protect everything under /dashboard
    '/dashboard/:path*',
    '/orders/:path*',
    '/settings/:path*',
  ],
};
