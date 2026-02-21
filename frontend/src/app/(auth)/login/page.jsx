'use client';
import { Descope } from '@descope/nextjs-sdk';
import { useSession } from '@descope/nextjs-sdk/client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated, isSessionLoading } = useSession();
  const [errorMsg, setErrorMsg] = useState('');


  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (!isSessionLoading && isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, isSessionLoading, router]);

  if (isSessionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  function handleError(e) {
    const detail = e?.detail;
    const msg =
      detail?.errorDescription ||
      detail?.error_description ||
      detail?.message ||
      detail?.error ||
      'Đã có lỗi xảy ra. Vui lòng thử lại.';
    setErrorMsg(msg);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left panel – branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-600 flex-col justify-between p-12">
        <Link href="/" className="text-white text-2xl font-bold tracking-tight">
          Sellwise
        </Link>
        <div>
          <h2 className="text-white text-4xl font-bold leading-snug mb-4">
            Quản lý đơn hàng<br />từ mọi sàn thương mại<br />tại một nơi.
          </h2>
          <p className="text-blue-200 text-base leading-relaxed">
            Shopee, TikTok Shop và nhiều hơn nữa — tất cả trong một bảng duy nhất.
          </p>
        </div>
        <p className="text-blue-300 text-sm">© 2025 Sellwise</p>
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
              Đăng nhập
            </h1>
            <p className="text-gray-500 text-sm">
              Chưa có tài khoản?{' '}
              <Link href="/register" className="text-blue-600 font-medium hover:underline">
                Đăng ký miễn phí
              </Link>
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
              {errorMsg}
            </div>
          )}

          {/* Descope flow – handles OTP, magic link, OAuth, etc. */}
          <Descope
            flowId="sign-up-or-in"
            onSuccess={async (e) => {
              const token = e?.detail?.sessionJwt;
              if (token) {
                await fetch('/api/auth/sync-user', {
                  method: 'POST',
                  headers: { authorization: `Bearer ${token}` },
                }).catch(() => {});
              }
              router.replace('/dashboard');
            }}
            onError={handleError}
            theme="light"
          />
        </div>
      </div>
    </div>
  );
}
