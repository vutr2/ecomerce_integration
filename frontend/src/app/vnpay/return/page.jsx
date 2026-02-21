'use client';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';

const PLAN_NAMES = { free: 'Miễn phí', pro: 'Pro', business: 'Business' };

function VNPayResult() {
  const params = useSearchParams();
  const router = useRouter();

  const status = params.get('status');
  const planId = params.get('planId');
  const amount = params.get('amount');
  const code = params.get('code');

  const isSuccess = status === 'success';
  const planName = PLAN_NAMES[planId] || planId;
  const displayAmount = amount
    ? (parseInt(amount) / 100).toLocaleString('vi-VN') + 'đ'
    : '—';

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-gray-100 p-8 max-w-md w-full text-center shadow-sm">
        {isSuccess ? (
          <>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-5">
              ✓
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Thanh toán thành công!</h1>
            <p className="text-gray-500 text-sm mb-6">
              Bạn đã nâng cấp lên gói <span className="font-semibold text-gray-800">{planName}</span> thành công.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Gói dịch vụ</span>
                <span className="font-semibold text-gray-900">{planName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Số tiền</span>
                <span className="font-semibold text-gray-900">{displayAmount}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Trạng thái</span>
                <span className="font-semibold text-green-600">Thành công</span>
              </div>
            </div>
            <button
              onClick={() => router.push('/billing')}
              className="w-full bg-blue-600 text-white text-sm font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Về trang Billing
            </button>
          </>
        ) : (
          <>
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-5">
              ✕
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Thanh toán thất bại</h1>
            <p className="text-gray-500 text-sm mb-2">
              Giao dịch không thành công.{' '}
              {code && code !== '00' && (
                <span className="text-gray-400">Mã lỗi: {code}</span>
              )}
            </p>
            <p className="text-gray-400 text-xs mb-6">
              Vui lòng thử lại hoặc chọn phương thức thanh toán khác.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => router.back()}
                className="flex-1 bg-gray-100 text-gray-700 text-sm font-semibold py-3 rounded-xl hover:bg-gray-200 transition-colors"
              >
                Thử lại
              </button>
              <button
                onClick={() => router.push('/billing')}
                className="flex-1 bg-blue-600 text-white text-sm font-semibold py-3 rounded-xl hover:bg-blue-700 transition-colors"
              >
                Về Billing
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function VNPayReturnPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <VNPayResult />
    </Suspense>
  );
}
