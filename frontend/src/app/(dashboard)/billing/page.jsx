'use client';
import { useState } from 'react';

const PLANS = [
  {
    id: 'free',
    name: 'Miễn phí',
    price: '0đ',
    amountVND: 0,
    period: '/tháng',
    current: true,
    features: ['2 sàn kết nối', '500 đơn/tháng', 'Báo cáo cơ bản', 'Hỗ trợ email'],
    color: 'border-blue-500 bg-blue-50',
    badge: 'bg-blue-600 text-white',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '299.000đ',
    amountVND: 299000,
    period: '/tháng',
    current: false,
    features: ['Không giới hạn sàn', 'Không giới hạn đơn', 'Báo cáo nâng cao', 'Hỗ trợ ưu tiên 24/7', 'Xuất Excel / PDF'],
    color: 'border-gray-200',
    badge: 'bg-gray-900 text-white',
  },
  {
    id: 'business',
    name: 'Business',
    price: '799.000đ',
    amountVND: 799000,
    period: '/tháng',
    current: false,
    features: ['Tất cả tính năng Pro', 'Quản lý đa nhân viên', 'API tùy chỉnh', 'SLA 99.9%', 'Onboarding 1-1'],
    color: 'border-gray-200',
    badge: 'bg-purple-600 text-white',
  },
];

const INVOICES = [
  { id: 'INV-2025-02', date: '01/02/2025', amount: '0đ', plan: 'Miễn phí', status: 'Miễn phí' },
  { id: 'INV-2025-01', date: '01/01/2025', amount: '0đ', plan: 'Miễn phí', status: 'Miễn phí' },
  { id: 'INV-2024-12', date: '01/12/2024', amount: '0đ', plan: 'Miễn phí', status: 'Miễn phí' },
];

export default function BillingPage() {
  const [billing, setBilling] = useState('monthly');
  const [currentPlan] = useState('free');
  const [upgrading, setUpgrading] = useState(null);
  const [error, setError] = useState(null);

  async function handleUpgrade(plan) {
    setUpgrading(plan.id);
    setError('');
    try {
      const amount = billing === 'yearly'
        ? Math.round(plan.amountVND * 0.8 * 12)
        : plan.amountVND;

      const res = await fetch('/api/payments/vnpay/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId: plan.id, planName: plan.name, amount }),
      });

      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || 'Không thể tạo link thanh toán');
        setUpgrading(null);
        return;
      }

      window.location.href = data.paymentUrl;
    } catch {
      setError('Lỗi kết nối. Vui lòng thử lại.');
      setUpgrading(null);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Billing</h1>
        <p className="text-gray-500 text-sm mt-1">Quản lý gói dịch vụ và lịch sử thanh toán.</p>
      </div>

      {/* Error banner */}
      {error && (
        <div className="flex items-center gap-3 bg-red-50 border border-red-100 rounded-2xl px-5 py-3">
          <span className="text-red-500 text-lg flex-shrink-0">⚠</span>
          <p className="text-sm text-red-600 flex-1">{error}</p>
          <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600 text-lg leading-none">×</button>
        </div>
      )}

      {/* Current plan summary */}
      {(() => {
        const active = PLANS.find((p) => p.id === currentPlan);
        return (
          <div className="bg-blue-600 rounded-2xl p-6 text-white flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-xs font-semibold opacity-70 mb-1">Gói hiện tại</div>
              <div className="text-2xl font-bold">{active.name}</div>
              <div className="text-blue-200 text-sm mt-1">
                {active.price === '0đ' ? 'Gia hạn tự động · Không tốn phí' : 'Gia hạn tự động hàng tháng'}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-semibold opacity-70 mb-1">Chu kỳ tiếp theo</div>
              <div className="text-lg font-bold">01/03/2025</div>
              <div className="text-blue-200 text-xs mt-1">{active.price} / tháng</div>
            </div>
          </div>
        );
      })()}

      {/* Plan toggle */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="text-sm font-bold text-gray-900">Chọn gói</h2>
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            {['monthly', 'yearly'].map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  billing === b ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {b === 'monthly' ? 'Tháng' : 'Năm'}
                {b === 'yearly' && (
                  <span className="ml-1.5 text-green-600 font-bold">-20%</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {PLANS.map((plan) => {
            const isCurrent = currentPlan === plan.id;
            const yearlyPrice =
              plan.price === '0đ'
                ? '0đ'
                : `${Math.round(parseInt(plan.price.replace(/\./g, '').replace('đ', '')) * 0.8 / 1000).toLocaleString()}.000đ`;

            return (
              <div
                key={plan.id}
                className={`bg-white rounded-2xl border-2 p-5 flex flex-col ${isCurrent ? plan.color : 'border-gray-200'}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-gray-900">{plan.name}</span>
                  {isCurrent && (
                    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${plan.badge}`}>
                      Hiện tại
                    </span>
                  )}
                </div>
                <div className="mb-4">
                  <span className="text-2xl font-bold text-gray-900">
                    {billing === 'yearly' ? yearlyPrice : plan.price}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">{plan.period}</span>
                </div>
                <ul className="space-y-2 flex-1 mb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                      <span className="text-green-500 flex-shrink-0">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                {isCurrent ? (
                  <div className="text-xs text-center text-blue-600 font-semibold py-2.5">
                    Gói đang dùng
                  </div>
                ) : (
                  <button
                    onClick={() => handleUpgrade(plan)}
                    disabled={upgrading === plan.id}
                    className="w-full bg-gray-900 text-white text-xs font-bold py-2.5 rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {upgrading === plan.id ? (
                      <>
                        <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Đang xử lý...
                      </>
                    ) : (
                      'Nâng cấp →'
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Invoice history */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold text-gray-900">Lịch sử thanh toán</h2>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wide">
            <div className="col-span-3">Mã hóa đơn</div>
            <div className="col-span-3">Ngày</div>
            <div className="col-span-3">Gói</div>
            <div className="col-span-2">Số tiền</div>
            <div className="col-span-1 text-right">Tải</div>
          </div>

          {INVOICES.map((inv, i) => (
            <div
              key={inv.id}
              className={`grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50/50 transition-colors ${
                i < INVOICES.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="col-span-3 text-xs font-mono text-gray-500">{inv.id}</div>
              <div className="col-span-3 text-sm text-gray-600">{inv.date}</div>
              <div className="col-span-3">
                <span className="text-xs font-semibold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full">
                  {inv.plan}
                </span>
              </div>
              <div className="col-span-2 text-sm font-bold text-gray-800">{inv.amount}</div>
              <div className="col-span-1 text-right">
                <button
                  onClick={() => alert(`Tải hóa đơn ${inv.id}`)}
                  className="text-gray-400 hover:text-blue-600 transition-colors text-sm"
                  title="Tải PDF"
                >
                  ↓
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cancel plan */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center justify-between gap-4 flex-wrap">
        <div>
          <div className="text-sm font-bold text-gray-900 mb-0.5">Hủy gói</div>
          <div className="text-xs text-gray-400">Bạn có thể hủy bất cứ lúc nào, hiệu lực vào cuối chu kỳ.</div>
        </div>
        <button className="text-sm font-semibold text-red-500 border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition-colors flex-shrink-0">
          Hủy gói dịch vụ
        </button>
      </section>
    </div>
  );
}
