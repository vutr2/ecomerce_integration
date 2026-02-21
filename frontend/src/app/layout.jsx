import './globals.css';
import { AuthProvider } from '@descope/nextjs-sdk';

export const metadata = {
  title: 'Sellwise – Quản lý đơn hàng Shopee & TikTok Shop',
  description:
    'Tổng hợp đơn hàng từ Shopee và TikTok Shop vào một nơi. Đơn giản, nhanh chóng, không cần kỹ thuật.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className="antialiased">
        <AuthProvider projectId={process.env.NEXT_PUBLIC_DESCOPE_PROJECT_ID}>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
