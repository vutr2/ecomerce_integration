'use client';
import { useState } from 'react';

// --- Mock data ---
const MONTHLY = [
  { month: 'T8', shopee: 42, tiktok: 28 },
  { month: 'T9', shopee: 55, tiktok: 33 },
  { month: 'T10', shopee: 48, tiktok: 40 },
  { month: 'T11', shopee: 70, tiktok: 52 },
  { month: 'T12', shopee: 95, tiktok: 68 },
  { month: 'T1', shopee: 61, tiktok: 44 },
  { month: 'T2', shopee: 74, tiktok: 50 },
];

const TOP_PRODUCTS = [
  { name: 'Áo thun basic trắng', platform: 'Shopee', sold: 184, revenue: '34.1M đ' },
  { name: 'Quần jogger đen size M', platform: 'TikTok', sold: 142, revenue: '45.4M đ' },
  { name: 'Váy hoa nhí pastel', platform: 'Shopee', sold: 118, revenue: '49.6M đ' },
  { name: 'Giày sneaker trắng', platform: 'Shopee', sold: 96, revenue: '62.4M đ' },
  { name: 'Túi tote canvas', platform: 'TikTok', sold: 88, revenue: '18.5M đ' },
];

const PERIODS = ['7 ngày', '30 ngày', '3 tháng', '12 tháng'];

const SUMMARY_BY_PERIOD = {
  '7 ngày':   { total: '28.4M đ', orders: 142, avg: '200K đ', growth: '+5.2%' },
  '30 ngày':  { total: '124.5M đ', orders: 520, avg: '239K đ', growth: '+8.1%' },
  '3 tháng':  { total: '312.8M đ', orders: 1480, avg: '211K đ', growth: '+12.4%' },
  '12 tháng': { total: '986.3M đ', orders: 5240, avg: '188K đ', growth: '+21.7%' },
};

const PLATFORM_EMOJI = { Shopee: '🛒', TikTok: '🎵' };

export default function RevenuePage() {
  const [period, setPeriod] = useState('30 ngày');

  const summary = SUMMARY_BY_PERIOD[period];
  const maxVal = Math.max(...MONTHLY.flatMap((m) => [m.shopee, m.tiktok]));

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Báo cáo doanh thu</h1>
          <p className="text-gray-500 text-sm mt-1">Tổng hợp doanh thu từ tất cả các sàn.</p>
        </div>

        {/* Period selector */}
        <div className="flex gap-1.5 bg-gray-100 p-1 rounded-xl">
          {PERIODS.map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                period === p
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Tổng doanh thu', value: summary.total, icon: '💰', color: 'text-blue-600' },
          { label: 'Số đơn hàng', value: summary.orders.toLocaleString(), icon: '📦', color: 'text-green-600' },
          { label: 'Giá trị TB / đơn', value: summary.avg, icon: '🧾', color: 'text-purple-600' },
          { label: 'Tăng trưởng', value: summary.growth, icon: '📈', color: 'text-orange-500' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-gray-400 font-medium">{s.label}</span>
              <span className="text-lg">{s.icon}</span>
            </div>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Chart + breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-bold text-gray-900">Doanh thu theo tháng (triệu đ)</h2>
            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-orange-400 inline-block" />
                Shopee
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-pink-500 inline-block" />
                TikTok
              </span>
            </div>
          </div>

          {/* Bars */}
          <div className="flex items-end gap-3 h-48">
            {MONTHLY.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 h-40">
                  <div
                    className="flex-1 bg-orange-400 rounded-t-md transition-all duration-500"
                    style={{ height: `${(m.shopee / maxVal) * 100}%` }}
                    title={`Shopee: ${m.shopee}M`}
                  />
                  <div
                    className="flex-1 bg-pink-500 rounded-t-md transition-all duration-500"
                    style={{ height: `${(m.tiktok / maxVal) * 100}%` }}
                    title={`TikTok: ${m.tiktok}M`}
                  />
                </div>
                <span className="text-xs text-gray-400 font-medium">{m.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Platform breakdown */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-5">
          <h2 className="text-sm font-bold text-gray-900">Theo sàn</h2>

          {/* Shopee */}
          <div className="p-4 rounded-xl bg-orange-50 border border-orange-100">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🛒</span>
              <span className="text-sm font-bold text-gray-900">Shopee</span>
            </div>
            <div className="text-2xl font-bold text-orange-500 mb-0.5">74.2M đ</div>
            <div className="text-xs text-gray-400">312 đơn · 60% tổng DT</div>
            <div className="mt-3 h-1.5 bg-orange-100 rounded-full">
              <div className="h-full bg-orange-400 rounded-full" style={{ width: '60%' }} />
            </div>
          </div>

          {/* TikTok */}
          <div className="p-4 rounded-xl bg-pink-50 border border-pink-100">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🎵</span>
              <span className="text-sm font-bold text-gray-900">TikTok Shop</span>
            </div>
            <div className="text-2xl font-bold text-pink-500 mb-0.5">50.3M đ</div>
            <div className="text-xs text-gray-400">208 đơn · 40% tổng DT</div>
            <div className="mt-3 h-1.5 bg-pink-100 rounded-full">
              <div className="h-full bg-pink-500 rounded-full" style={{ width: '40%' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Top products */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50">
          <h2 className="text-sm font-bold text-gray-900">Sản phẩm bán chạy</h2>
        </div>
        <div>
          {TOP_PRODUCTS.map((p, i) => (
            <div
              key={p.name}
              className={`flex items-center gap-4 px-6 py-4 ${i < TOP_PRODUCTS.length - 1 ? 'border-b border-gray-50' : ''} hover:bg-gray-50/50 transition-colors`}
            >
              {/* Rank */}
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                i === 0 ? 'bg-yellow-100 text-yellow-600' :
                i === 1 ? 'bg-gray-100 text-gray-500' :
                i === 2 ? 'bg-orange-100 text-orange-500' :
                'bg-gray-50 text-gray-400'
              }`}>
                {i + 1}
              </div>

              {/* Platform icon */}
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${p.platform === 'Shopee' ? 'bg-orange-50' : 'bg-pink-50'}`}>
                {PLATFORM_EMOJI[p.platform]}
              </div>

              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-gray-800 truncate">{p.name}</div>
                <div className="text-xs text-gray-400">{p.platform} · {p.sold} đã bán</div>
              </div>

              <div className="text-sm font-bold text-gray-900 flex-shrink-0">{p.revenue}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
