'use client';
import { useUser } from '@descope/nextjs-sdk/client';
import { useRouter } from 'next/navigation';

const STATS = [
  { label: 'Đơn hôm nay', value: '48', delta: '+12%', color: 'text-blue-600', bg: 'bg-blue-50' },
  { label: 'Doanh thu tháng', value: '124.5M đ', delta: '+8%', color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'Chờ xử lý', value: '5', delta: '-2', color: 'text-orange-500', bg: 'bg-orange-50' },
  { label: 'Đã hoàn thành', value: '1,284', delta: '+3%', color: 'text-purple-600', bg: 'bg-purple-50' },
];

const RECENT_ORDERS = [
  { id: '#SHP-8821', name: 'Áo thun basic trắng', platform: 'Shopee', status: 'Đang giao', statusColor: 'text-blue-600 bg-blue-50', amount: '185.000đ', time: '10 phút trước' },
  { id: '#TTK-4402', name: 'Quần jogger đen size M', platform: 'TikTok', status: 'Mới', statusColor: 'text-green-600 bg-green-50', amount: '320.000đ', time: '23 phút trước' },
  { id: '#SHP-8820', name: 'Váy hoa nhí pastel', platform: 'Shopee', status: 'Hoàn thành', statusColor: 'text-gray-400 bg-gray-100', amount: '420.000đ', time: '1 giờ trước' },
  { id: '#TTK-4401', name: 'Túi tote canvas', platform: 'TikTok', status: 'Đang giao', statusColor: 'text-blue-600 bg-blue-50', amount: '210.000đ', time: '2 giờ trước' },
  { id: '#SHP-8819', name: 'Giày sneaker trắng', platform: 'Shopee', status: 'Hoàn thành', statusColor: 'text-gray-400 bg-gray-100', amount: '650.000đ', time: '3 giờ trước' },
];

const PLATFORM_STATS = [
  { name: 'Shopee', orders: 312, revenue: '74.2M đ', pct: 60, color: 'bg-orange-400' },
  { name: 'TikTok Shop', orders: 208, revenue: '50.3M đ', pct: 40, color: 'bg-pink-500' },
];

const PLATFORM_EMOJI = { Shopee: '🛒', TikTok: '🎵' };

export default function DashboardPage() {
  const { user } = useUser();
  const router = useRouter();
  const displayName = user?.name || user?.email?.split('@')[0] || 'bạn';

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Xin chào, {displayName} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">Đây là tổng quan hoạt động của bạn hôm nay.</p>
        </div>
        <button
          onClick={() => router.push('/settings')}
          className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-gray-300 transition-colors"
        >
          <span>⚙</span> Kết nối shop
        </button>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="text-xs text-gray-400 font-medium mb-2">{s.label}</div>
            <div className={`text-2xl font-bold ${s.color} mb-1`}>{s.value}</div>
            <div className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${s.bg} ${s.color}`}>
              {s.delta}
            </div>
          </div>
        ))}
      </div>

      {/* Main content: recent orders + platform breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Recent orders */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-50">
            <h2 className="text-sm font-bold text-gray-900">Đơn hàng gần đây</h2>
            <button
              onClick={() => router.push('/orders')}
              className="text-xs text-blue-600 font-medium hover:underline"
            >
              Xem tất cả →
            </button>
          </div>
          <div>
            {RECENT_ORDERS.map((o, i) => (
              <div
                key={o.id}
                className={`flex items-center gap-3 px-6 py-3.5 ${i < RECENT_ORDERS.length - 1 ? 'border-b border-gray-50' : ''} hover:bg-gray-50/50 transition-colors`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${o.platform === 'Shopee' ? 'bg-orange-50' : 'bg-pink-50'}`}>
                  {PLATFORM_EMOJI[o.platform]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-800 truncate">{o.name}</div>
                  <div className="text-xs text-gray-400">{o.id} · {o.time}</div>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${o.statusColor}`}>
                  {o.status}
                </span>
                <span className="text-sm font-bold text-gray-800 flex-shrink-0 ml-1">{o.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          {/* Platform breakdown */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <h2 className="text-sm font-bold text-gray-900 mb-4">Theo sàn</h2>
            <div className="space-y-4">
              {PLATFORM_STATS.map((p) => (
                <div key={p.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-gray-700">{p.name}</span>
                    <span className="text-sm font-bold text-gray-900">{p.orders} đơn</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${p.color}`} style={{ width: `${p.pct}%` }} />
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{p.revenue}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Connect prompt */}
          <div className="bg-blue-600 rounded-2xl p-6 text-white">
            <div className="text-base font-bold mb-1">Kết nối thêm shop</div>
            <p className="text-blue-200 text-xs leading-relaxed mb-4">
              Thêm Shopee hoặc TikTok Shop để đồng bộ toàn bộ đơn hàng tự động.
            </p>
            <button
              onClick={() => router.push('/settings')}
              className="w-full bg-white text-blue-600 text-sm font-semibold py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
            >
              Kết nối ngay →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
