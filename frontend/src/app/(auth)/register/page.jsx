'use client';
import { Descope } from '@descope/nextjs-sdk';
import { useSession } from '@descope/nextjs-sdk/client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const { isAuthenticated, isSessionLoading } = useSession();
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isSessionLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, isSessionLoading, router]);

  function handleError(e) {
    const detail = e?.detail;
    const msg =
      detail?.errorDescription ||
      detail?.error_description ||
      detail?.message ||
      detail?.error ||
      'Đã có lỗi xảy ra. Vui lòng thử lại.';
    console.error('Register error detail:', detail);
    setErrorMsg(msg);
  }

  if (isSessionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left panel – branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gray-900 flex-col justify-between p-12">
        <Link href="/" className="text-white text-2xl font-bold tracking-tight">
          Sellwise
        </Link>
        <div>
          <h2 className="text-white text-4xl font-bold leading-snug mb-4">
            Bắt đầu miễn phí.<br />Không cần thẻ tín dụng.
          </h2>
          <ul className="space-y-3 mt-6">
            {[
              'Kết nối Shopee & TikTok Shop trong 1 click',
              'Tổng hợp đơn hàng tự động mỗi 10 phút',
              'Báo cáo doanh thu rõ ràng, dễ hiểu',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-300 text-sm">
                <span className="text-blue-400 font-bold mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-gray-600 text-sm">© 2025 Sellwise</p>
      </div>

      {/* Right panel – form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link href="/" className="lg:hidden block text-blue-600 text-2xl font-bold tracking-tight mb-10">
            Sellwise
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight mb-1">
              Tạo tài khoản
            </h1>
            <p className="text-gray-500 text-sm">
              Đã có tài khoản?{' '}
              <Link href="/login" className="text-blue-600 font-medium hover:underline">
                Đăng nhập
              </Link>
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
              {errorMsg}
            </div>
          )}

          {/* Descope flow – handles sign-up */}
          <Descope
            flowId="sign-up-or-in"
            onSuccess={() => router.replace('/dashboard')}
            onError={handleError}
            theme="light"
          />
        </div>
      </div>
    </div>
  );
}
