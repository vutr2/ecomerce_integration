'use client';
import { useUser } from '@descope/nextjs-sdk/client';
import { useState } from 'react';

const CONNECTIONS = [
  {
    id: 'shopee',
    name: 'Shopee',
    emoji: '🛒',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
    badge: 'text-orange-600 bg-orange-50',
    desc: 'Kết nối tài khoản Shopee Seller để đồng bộ đơn hàng tự động.',
    connected: true,
    shopName: 'MyShop Official',
    lastSync: '2 phút trước',
  },
  {
    id: 'tiktok',
    name: 'TikTok Shop',
    emoji: '🎵',
    bg: 'bg-pink-50',
    border: 'border-pink-100',
    badge: 'text-pink-600 bg-pink-50',
    desc: 'Kết nối TikTok Shop để quản lý đơn từ livestream và video.',
    connected: false,
    shopName: null,
    lastSync: null,
  },
];

export default function SettingsPage() {
  const { user } = useUser();
  const [connections, setConnections] = useState(CONNECTIONS);
  const [syncing, setSyncing] = useState(null);

  const displayName = user?.name || '';
  const email = user?.email || '';

  function handleConnect(id) {
    alert(`Chuyển đến trang xác thực ${id === 'shopee' ? 'Shopee' : 'TikTok Shop'}...`);
  }

  function handleDisconnect(id) {
    setConnections((prev) =>
      prev.map((c) => (c.id === id ? { ...c, connected: false, shopName: null, lastSync: null } : c))
    );
  }

  async function handleSync(id) {
    setSyncing(id);
    await new Promise((r) => setTimeout(r, 1500));
    setSyncing(null);
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Cài đặt</h1>
        <p className="text-gray-500 text-sm mt-1">Quản lý tài khoản và kết nối sàn thương mại.</p>
      </div>

      {/* Account info */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="text-sm font-bold text-gray-900 mb-5">Tài khoản</h2>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white text-xl font-bold flex items-center justify-center flex-shrink-0">
            {displayName?.[0]?.toUpperCase() || email?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <div className="text-base font-bold text-gray-900">{displayName || '—'}</div>
            <div className="text-sm text-gray-400">{email}</div>
            <div className="mt-1">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-600">
                Gói Miễn phí
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Platform connections */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold text-gray-900">Kết nối sàn</h2>
        {connections.map((c) => (
          <div key={c.id} className={`bg-white rounded-2xl border ${c.connected ? c.border : 'border-gray-100'} p-6`}>
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center text-2xl flex-shrink-0`}>
                {c.emoji}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base font-bold text-gray-900">{c.name}</span>
                  {c.connected && (
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${c.badge}`}>
                      Đã kết nối
                    </span>
                  )}
                </div>
                {c.connected ? (
                  <div className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">{c.shopName}</span>
                    {c.lastSync && (
                      <span className="text-gray-400"> · Đồng bộ {c.lastSync}</span>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 leading-relaxed">{c.desc}</p>
                )}
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              {c.connected ? (
                <>
                  <button
                    onClick={() => handleSync(c.id)}
                    disabled={syncing === c.id}
                    className="flex items-center gap-1.5 text-sm font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-xl transition-colors disabled:opacity-60"
                  >
                    <span className={syncing === c.id ? 'animate-spin inline-block' : ''}>↻</span>
                    {syncing === c.id ? 'Đang đồng bộ...' : 'Đồng bộ ngay'}
                  </button>
                  <button
                    onClick={() => handleDisconnect(c.id)}
                    className="text-sm font-semibold text-red-500 hover:text-red-600 px-4 py-2 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    Ngắt kết nối
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleConnect(c.id)}
                  className="text-sm font-semibold bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Kết nối {c.name} →
                </button>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Sync settings */}
      <section className="bg-white rounded-2xl border border-gray-100 p-6">
        <h2 className="text-sm font-bold text-gray-900 mb-5">Đồng bộ</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-gray-800">Tự động đồng bộ</div>
              <div className="text-xs text-gray-400 mt-0.5">Cập nhật đơn hàng mỗi 10 phút</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-10 h-6 bg-gray-200 peer-checked:bg-blue-600 rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow after:transition-transform peer-checked:after:translate-x-4" />
            </label>
          </div>
          <div className="h-px bg-gray-50" />
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-gray-800">Thông báo đơn mới</div>
              <div className="text-xs text-gray-400 mt-0.5">Nhận thông báo khi có đơn mới</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-10 h-6 bg-gray-200 peer-checked:bg-blue-600 rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:w-5 after:h-5 after:bg-white after:rounded-full after:shadow after:transition-transform peer-checked:after:translate-x-4" />
            </label>
          </div>
        </div>
      </section>

      {/* Danger zone */}
      <section className="bg-white rounded-2xl border border-red-100 p-6">
        <h2 className="text-sm font-bold text-red-500 mb-2">Vùng nguy hiểm</h2>
        <p className="text-sm text-gray-400 mb-4">
          Xóa tài khoản sẽ xóa toàn bộ dữ liệu và không thể khôi phục.
        </p>
        <button className="text-sm font-semibold text-red-500 border border-red-200 px-4 py-2 rounded-xl hover:bg-red-50 transition-colors">
          Xóa tài khoản
        </button>
      </section>
    </div>
  );
}
