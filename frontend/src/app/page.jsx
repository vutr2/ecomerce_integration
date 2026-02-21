'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

const FEATURES = [
  {
    icon: '📦',
    title: 'Đơn hàng tập trung',
    desc: 'Shopee và TikTok Shop hiện trong một bảng duy nhất. Không cần chuyển tab liên tục.',
  },
  {
    icon: '🔄',
    title: 'Tự động đồng bộ',
    desc: 'Đơn mới cập nhật mỗi 10 phút. Không lo bỏ sót hay xử lý trễ.',
  },
  {
    icon: '📊',
    title: 'Báo cáo doanh thu',
    desc: 'Xem tổng doanh thu theo ngày, tuần, tháng. Rõ ràng, dễ hiểu.',
  },
  {
    icon: '🔗',
    title: 'Kết nối 1 click',
    desc: 'Chỉ cần đăng nhập tài khoản shop là xong. Không cần biết API hay kỹ thuật.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Tạo tài khoản',
    desc: 'Đăng ký miễn phí trong 30 giây.',
  },
  {
    num: '02',
    title: 'Kết nối shop',
    desc: 'Bấm Connect Shopee hoặc TikTok Shop, đăng nhập tài khoản của bạn là xong.',
  },
  {
    num: '03',
    title: 'Quản lý đơn hàng',
    desc: 'Toàn bộ đơn hàng hiện ra ngay. Lọc, cập nhật trạng thái, xem doanh thu.',
  },
];

const PLANS = [
  {
    name: 'Miễn phí',
    price: '0đ',
    per: 'mãi mãi',
    features: ['1 sàn kết nối', '50 đơn / tháng', 'Báo cáo cơ bản'],
    cta: 'Dùng thử ngay',
    highlight: false,
  },
  {
    name: 'Basic',
    price: '199k',
    per: '/ tháng',
    features: [
      '2 sàn kết nối',
      '500 đơn / tháng',
      'Báo cáo doanh thu',
      'Hỗ trợ qua Zalo',
    ],
    cta: 'Bắt đầu ngay',
    highlight: true,
  },
  {
    name: 'Pro',
    price: '499k',
    per: '/ tháng',
    features: [
      'Không giới hạn sàn',
      'Không giới hạn đơn',
      'Báo cáo nâng cao',
      'Hỗ trợ ưu tiên 24/7',
    ],
    cta: 'Liên hệ tư vấn',
    highlight: false,
  },
];

const ORDERS = [
  {
    id: '#SHP-8821',
    name: 'Áo thun basic trắng',
    platform: 'Shopee',
    emoji: '🛒',
    status: 'Đang giao',
    statusClass: 'text-blue-600 bg-blue-50',
    amount: '185.000đ',
  },
  {
    id: '#TTK-4402',
    name: 'Quần jogger đen size M',
    platform: 'TikTok',
    emoji: '🎵',
    status: 'Mới',
    statusClass: 'text-green-600 bg-green-50',
    amount: '320.000đ',
  },
  {
    id: '#SHP-8819',
    name: 'Váy hoa nhí pastel',
    platform: 'Shopee',
    emoji: '🛒',
    status: 'Hoàn thành',
    statusClass: 'text-gray-400 bg-gray-50',
    amount: '420.000đ',
  },
  {
    id: '#TTK-4401',
    name: 'Túi tote canvas',
    platform: 'TikTok',
    emoji: '🎵',
    status: 'Đang giao',
    statusClass: 'text-blue-600 bg-blue-50',
    amount: '210.000đ',
  },
];

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function FadeUp({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function SellwiseLanding() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="bg-white text-gray-900 overflow-x-hidden">
      {/* NAV */}
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100' : ''}`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600 tracking-tight">
            Sellwise
          </span>
          <div className="hidden md:flex items-center gap-8">
            {[
              ['Tính năng', 'features'],
              ['Cách dùng', 'how'],
              ['Bảng giá', 'pricing'],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => goto(id)}
                className="text-sm text-gray-500 hover:text-gray-900 transition-colors"
              >
                {label}
              </button>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => router.push('/login')}
              className="text-sm text-gray-600 hover:text-gray-900 px-4 py-2 transition-colors"
            >
              Đăng nhập
            </button>
            <button
              onClick={() => router.push('/register')}
              className="text-sm font-semibold bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Dùng thử miễn phí
            </button>
          </div>
          <button
            className="md:hidden text-gray-600 text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
            {[
              ['Tính năng', 'features'],
              ['Cách dùng', 'how'],
              ['Bảng giá', 'pricing'],
            ].map(([label, id]) => (
              <button
                key={id}
                onClick={() => goto(id)}
                className="text-left text-sm text-gray-600"
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => router.push('/register')}
              className="w-full bg-blue-600 text-white text-sm font-semibold py-3 rounded-xl mt-2"
            >
              Dùng thử miễn phí
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(90deg, #e5e7eb 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.35,
          }}
        />
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #dbeafe 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          <div
            className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-8 tracking-wide"
            style={{ opacity: 0, animation: 'fadeUp 0.5s ease 0.1s forwards' }}
          >
            🇻🇳 Dành cho người bán Việt Nam
          </div>
          <h1
            className="text-5xl md:text-7xl font-bold leading-tight tracking-tight text-gray-900 mb-6"
            style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.2s forwards' }}
          >
            Quản lý đơn hàng
            <br />
            <span className="text-blue-600">Shopee & TikTok</span>
            <br />
            tại một nơi
          </h1>
          <p
            className="text-lg text-gray-500 leading-relaxed max-w-xl mx-auto mb-10"
            style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.3s forwards' }}
          >
            Không cần chuyển tab. Không bỏ sót đơn. Sellwise tổng hợp tất cả đơn
            hàng từ nhiều sàn vào một bảng duy nhất.
          </p>
          <div
            className="flex flex-wrap justify-center gap-3 mb-6"
            style={{ opacity: 0, animation: 'fadeUp 0.6s ease 0.4s forwards' }}
          >
            <button
              onClick={() => router.push('/register')}
              className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-2xl text-base hover:bg-blue-700 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-200"
            >
              Dùng thử miễn phí →
            </button>
            <button
              onClick={() => goto('how')}
              className="bg-white text-gray-700 font-semibold px-8 py-4 rounded-2xl text-base border border-gray-200 hover:border-gray-300 transition-all"
            >
              Xem cách hoạt động
            </button>
          </div>
          <p
            className="text-xs text-gray-400"
            style={{ opacity: 0, animation: 'fadeUp 0.5s ease 0.5s forwards' }}
          >
            ✓ Miễn phí 30 ngày &nbsp;·&nbsp; ✓ Không cần thẻ tín dụng
            &nbsp;·&nbsp; ✓ Hủy bất cứ lúc nào
          </p>
        </div>

        {/* Mock dashboard */}
        <div
          className="relative z-10 mt-16 w-full max-w-2xl mx-auto"
          style={{ opacity: 0, animation: 'fadeUp 0.8s ease 0.5s forwards' }}
        >
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl shadow-gray-200/80 overflow-hidden">
            <div className="bg-gray-50 border-b border-gray-100 px-5 py-3.5 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
              <span className="ml-3 text-xs text-gray-400 font-medium">
                Sellwise — Dashboard
              </span>
            </div>
            <div className="grid grid-cols-3 border-b border-gray-100">
              {[
                ['Hôm nay', '48 đơn', 'text-blue-600'],
                ['Doanh thu', '12.4M đ', 'text-green-600'],
                ['Chờ xử lý', '5 đơn', 'text-orange-500'],
              ].map(([label, val, color]) => (
                <div
                  key={label}
                  className="px-5 py-4 border-r border-gray-100 last:border-r-0"
                >
                  <div className="text-xs text-gray-400 font-medium mb-1">
                    {label}
                  </div>
                  <div className={`text-lg font-bold ${color}`}>{val}</div>
                </div>
              ))}
            </div>
            {ORDERS.map((o) => (
              <div
                key={o.id}
                className="flex items-center gap-3 px-5 py-3.5 border-b border-gray-50 last:border-b-0 hover:bg-gray-50/50 transition-colors"
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${o.platform === 'Shopee' ? 'bg-red-50' : 'bg-pink-50'}`}
                >
                  {o.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-800 truncate">
                    {o.name}
                  </div>
                  <div className="text-xs text-gray-400">
                    {o.id} · {o.platform}
                  </div>
                </div>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full flex-shrink-0 ${o.statusClass}`}
                >
                  {o.status}
                </span>
                <span className="text-sm font-bold text-gray-800 flex-shrink-0">
                  {o.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }`}</style>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-28 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide">
              Tính năng
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
              Mọi thứ bạn cần để bán hàng tốt hơn
            </h2>
            <p className="text-gray-500 text-lg max-w-md mx-auto">
              Tập trung vào việc bán. Sellwise lo phần còn lại.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            <FadeUp className="md:col-span-7" delay={0.1}>
              <div className="bg-white rounded-2xl border border-gray-100 p-10 h-full hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300">
                <div className="text-4xl mb-5">{FEATURES[0].icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">
                  {FEATURES[0].title}
                </h3>
                <p className="text-gray-500 text-base leading-relaxed">
                  {FEATURES[0].desc}
                </p>
              </div>
            </FadeUp>
            <div className="md:col-span-5 flex flex-col gap-5">
              {FEATURES.slice(1, 3).map((f, i) => (
                <FadeUp key={f.title} delay={0.15 + i * 0.1}>
                  <div className="bg-white rounded-2xl border border-gray-100 p-7 hover:border-blue-100 hover:shadow-lg hover:shadow-blue-50 transition-all duration-300">
                    <div className="text-3xl mb-3">{f.icon}</div>
                    <h3 className="text-lg font-bold mb-2 text-gray-900">
                      {f.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </FadeUp>
              ))}
            </div>
            <FadeUp className="md:col-span-12" delay={0.3}>
              <div className="bg-blue-600 rounded-2xl p-10 flex flex-col md:flex-row md:items-center gap-6">
                <div className="text-4xl">{FEATURES[3].icon}</div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white">
                    {FEATURES[3].title}
                  </h3>
                  <p className="text-blue-100 text-base leading-relaxed max-w-xl">
                    {FEATURES[3].desc}
                  </p>
                </div>
                <button
                  onClick={() => router.push('/register')}
                  className="md:ml-auto flex-shrink-0 bg-white text-blue-600 font-semibold px-6 py-3 rounded-xl text-sm hover:bg-blue-50 transition-colors"
                >
                  Kết nối ngay →
                </button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-20">
            <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide">
              Cách dùng
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
              Bắt đầu trong 3 bước đơn giản
            </h2>
            <p className="text-gray-500 text-lg">
              Không cần kỹ thuật. Không cần hướng dẫn dài.
            </p>
          </FadeUp>
          <div className="relative">
            <div className="hidden md:block absolute top-8 left-[calc(16.6%+2rem)] right-[calc(16.6%+2rem)] h-px bg-gray-200" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {STEPS.map((s, i) => (
                <FadeUp key={s.num} delay={i * 0.15}>
                  <div className="text-center relative">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 text-white text-xl font-bold mb-6 relative z-10">
                      {s.num}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900">
                      {s.title}
                    </h3>
                    <p className="text-gray-500 leading-relaxed">{s.desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-28 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-4 py-1.5 rounded-full mb-4 tracking-wide">
              Bảng giá
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
              Giá cả minh bạch, không phát sinh
            </h2>
            <p className="text-gray-500 text-lg">
              Bắt đầu miễn phí, nâng cấp khi cần.
            </p>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {PLANS.map((plan, i) => (
              <FadeUp key={plan.name} delay={i * 0.1}>
                <div
                  className={`rounded-2xl p-8 transition-all duration-300 ${plan.highlight ? 'bg-blue-600 text-white shadow-2xl shadow-blue-200 scale-105' : 'bg-white border border-gray-100 hover:border-gray-200 hover:shadow-lg'}`}
                >
                  {plan.highlight && (
                    <span className="inline-block bg-white/20 text-white text-xs font-semibold px-3 py-1 rounded-full mb-4">
                      ⭐ Phổ biến nhất
                    </span>
                  )}
                  <div
                    className={`text-sm font-semibold mb-2 ${plan.highlight ? 'text-blue-100' : 'text-gray-500'}`}
                  >
                    {plan.name}
                  </div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span
                      className={`text-sm ${plan.highlight ? 'text-blue-200' : 'text-gray-400'}`}
                    >
                      {plan.per}
                    </span>
                  </div>
                  <div
                    className={`my-6 h-px ${plan.highlight ? 'bg-white/20' : 'bg-gray-100'}`}
                  />
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-center gap-2 text-sm ${plan.highlight ? 'text-blue-50' : 'text-gray-600'}`}
                      >
                        <span
                          className={`font-bold ${plan.highlight ? 'text-white' : 'text-blue-600'}`}
                        >
                          ✓
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => router.push(plan.name === 'Pro' ? '/contact' : '/register')}
                    className={`w-full py-3.5 rounded-xl text-sm font-semibold transition-all ${plan.highlight ? 'bg-white text-blue-600 hover:bg-blue-50' : 'border border-blue-600 text-blue-600 hover:bg-blue-50'}`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <FadeUp>
          <div className="max-w-3xl mx-auto text-center bg-gray-900 rounded-3xl px-10 py-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-5">
              Sẵn sàng bán hàng thông minh hơn?
            </h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Hàng ngàn shop Việt Nam đang tiết kiệm thời gian mỗi ngày với
              Sellwise.
            </p>
            <button
              onClick={() => router.push('/register')}
              className="bg-blue-600 text-white font-semibold px-10 py-4 rounded-2xl text-base hover:bg-blue-500 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-900/40"
            >
              Bắt đầu miễn phí ngay →
            </button>
            <p className="text-gray-600 text-sm mt-5">Không cần thẻ tín dụng</p>
          </div>
        </FadeUp>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-lg font-bold text-blue-600">Sellwise</span>
          <div className="flex gap-8">
            {['Điều khoản', 'Chính sách', 'Liên hệ'].map((l) => (
              <a
                key={l}
                href="#"
                className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
              >
                {l}
              </a>
            ))}
          </div>
          <span className="text-sm text-gray-300">
            © 2025 Sellwise. All rights reserved.
          </span>
        </div>
      </footer>
    </div>
  );
}
