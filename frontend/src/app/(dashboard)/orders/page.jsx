'use client';
import { useState } from 'react';

const ALL_ORDERS = [
  { id: '#SHP-8821', name: 'Áo thun basic trắng', platform: 'Shopee', status: 'Đang giao', amount: '185.000đ', customer: 'Nguyễn Văn A', date: '20/02/2025' },
  { id: '#TTK-4402', name: 'Quần jogger đen size M', platform: 'TikTok', status: 'Mới', amount: '320.000đ', customer: 'Trần Thị B', date: '20/02/2025' },
  { id: '#SHP-8820', name: 'Váy hoa nhí pastel', platform: 'Shopee', status: 'Hoàn thành', amount: '420.000đ', customer: 'Lê Thị C', date: '19/02/2025' },
  { id: '#TTK-4401', name: 'Túi tote canvas', platform: 'TikTok', status: 'Đang giao', amount: '210.000đ', customer: 'Phạm Văn D', date: '19/02/2025' },
  { id: '#SHP-8819', name: 'Giày sneaker trắng', platform: 'Shopee', status: 'Hoàn thành', amount: '650.000đ', customer: 'Hoàng Thị E', date: '19/02/2025' },
  { id: '#TTK-4400', name: 'Mũ bucket beige', platform: 'TikTok', status: 'Đã hủy', amount: '150.000đ', customer: 'Vũ Văn F', date: '18/02/2025' },
  { id: '#SHP-8818', name: 'Kính mắt oval đen', platform: 'Shopee', status: 'Hoàn thành', amount: '280.000đ', customer: 'Đặng Thị G', date: '18/02/2025' },
  { id: '#TTK-4399', name: 'Dép quai ngang be', platform: 'TikTok', status: 'Mới', amount: '195.000đ', customer: 'Bùi Văn H', date: '17/02/2025' },
  { id: '#SHP-8817', name: 'Áo khoác denim xanh', platform: 'Shopee', status: 'Đang giao', amount: '520.000đ', customer: 'Ngô Thị I', date: '17/02/2025' },
  { id: '#TTK-4398', name: 'Quần short kaki kem', platform: 'TikTok', status: 'Hoàn thành', amount: '245.000đ', customer: 'Đinh Văn J', date: '16/02/2025' },
];

const STATUS_STYLES = {
  'Mới': 'text-green-600 bg-green-50',
  'Đang giao': 'text-blue-600 bg-blue-50',
  'Hoàn thành': 'text-gray-400 bg-gray-100',
  'Đã hủy': 'text-red-500 bg-red-50',
};

const PLATFORM_EMOJI = { Shopee: '🛒', TikTok: '🎵' };

const FILTERS = ['Tất cả', 'Mới', 'Đang giao', 'Hoàn thành', 'Đã hủy'];
const PLATFORMS = ['Tất cả', 'Shopee', 'TikTok'];

export default function OrdersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tất cả');
  const [platformFilter, setPlatformFilter] = useState('Tất cả');

  const filtered = ALL_ORDERS.filter((o) => {
    const matchSearch =
      o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'Tất cả' || o.status === statusFilter;
    const matchPlatform = platformFilter === 'Tất cả' || o.platform === platformFilter;
    return matchSearch && matchStatus && matchPlatform;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Đơn hàng</h1>
        <p className="text-gray-500 text-sm mt-1">Quản lý toàn bộ đơn từ Shopee và TikTok Shop.</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            type="text"
            placeholder="Tìm theo tên, mã đơn, khách hàng..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
          />
        </div>

        {/* Status filter */}
        <div className="flex gap-1.5 flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                statusFilter === f
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Platform filter */}
        <div className="flex gap-1.5">
          {PLATFORMS.map((p) => (
            <button
              key={p}
              onClick={() => setPlatformFilter(p)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                platformFilter === p
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Table header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-gray-50 text-xs font-semibold text-gray-400 uppercase tracking-wide">
          <div className="col-span-1">Sàn</div>
          <div className="col-span-2">Mã đơn</div>
          <div className="col-span-3">Sản phẩm</div>
          <div className="col-span-2">Khách hàng</div>
          <div className="col-span-1">Ngày</div>
          <div className="col-span-2">Trạng thái</div>
          <div className="col-span-1 text-right">Tiền</div>
        </div>

        {/* Rows */}
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-sm">
            Không tìm thấy đơn hàng nào.
          </div>
        ) : (
          filtered.map((o, i) => (
            <div
              key={o.id}
              className={`grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50/60 transition-colors ${
                i < filtered.length - 1 ? 'border-b border-gray-50' : ''
              }`}
            >
              <div className="col-span-1">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${o.platform === 'Shopee' ? 'bg-orange-50' : 'bg-pink-50'}`}>
                  {PLATFORM_EMOJI[o.platform]}
                </div>
              </div>
              <div className="col-span-2 text-xs font-mono text-gray-500">{o.id}</div>
              <div className="col-span-3 text-sm font-semibold text-gray-800 truncate">{o.name}</div>
              <div className="col-span-2 text-sm text-gray-500 truncate">{o.customer}</div>
              <div className="col-span-1 text-xs text-gray-400">{o.date}</div>
              <div className="col-span-2">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_STYLES[o.status]}`}>
                  {o.status}
                </span>
              </div>
              <div className="col-span-1 text-sm font-bold text-gray-800 text-right">{o.amount}</div>
            </div>
          ))
        )}

        {/* Footer */}
        <div className="px-6 py-3 border-t border-gray-50 text-xs text-gray-400">
          Hiển thị {filtered.length} / {ALL_ORDERS.length} đơn hàng
        </div>
      </div>
    </div>
  );
}
