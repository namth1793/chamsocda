import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-16" style={{ background: 'linear-gradient(160deg,#1a1a2e 0%,#2d1b3d 100%)' }}>

      {/* Top strip */}
      <div className="border-b border-white/8">
        <div className="max-w-screen-xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-6 text-xs text-gray-400 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Đang hoạt động
            </span>
            <span>Hotline: <strong className="text-white">0123 456 789</strong></span>
            <span>9:00 – 21:00, Thứ 2 – CN</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-emerald-900/50 text-emerald-400 font-semibold">
              Miễn phí ship đơn ≥ 300k
            </span>
            <span className="px-3 py-1 rounded-full bg-blue-900/50 text-blue-400 font-semibold">
              Đổi trả 7 ngày
            </span>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-screen-xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <span className="text-white font-extrabold text-xl tracking-tight">SkincareVN</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-5">
            Cửa hàng mỹ phẩm chăm sóc da chính hãng, chất lượng cao cấp.
            Mỗi làn da đều xứng đáng được yêu thương và chăm sóc đúng cách.
          </p>
          <div className="flex gap-2">
            {['Facebook', 'Instagram', 'TikTok'].map(s => (
              <button key={s} title={s}
                      className="h-9 px-3 rounded-xl text-xs font-semibold text-gray-400
                                 transition-all hover:scale-105"
                      style={{ background: 'rgba(255,255,255,0.07)' }}
                      onMouseOver={e => { e.currentTarget.style.background='rgba(233,30,140,0.3)'; e.currentTarget.style.color='#fff'; }}
                      onMouseOut={e  => { e.currentTarget.style.background='rgba(255,255,255,0.07)'; e.currentTarget.style.color=''; }}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Danh mục */}
        <div>
          <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full" style={{ background: '#F8C8DC' }}></span>
            Danh Mục Sản Phẩm
          </h4>
          <ul className="space-y-2.5">
            {[
              [1, 'Sữa Rửa Mặt'],
              [2, 'Toner & Essence'],
              [3, 'Serum & Ampoule'],
              [4, 'Kem Dưỡng Ẩm'],
              [5, 'Kem Chống Nắng'],
              [6, 'Mặt Nạ'],
            ].map(([id, name]) => (
              <li key={id}>
                <Link to={`/products?category=${id}`}
                      className="text-gray-400 text-sm font-medium hover:text-white transition-all duration-200">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Chính sách */}
        <div>
          <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full" style={{ background: '#F8C8DC' }}></span>
            Chính Sách & Hỗ Trợ
          </h4>
          <ul className="space-y-2.5">
            {[
              'Chính sách vận chuyển',
              'Chính sách đổi trả',
              'Bảo mật thông tin',
              'Điều khoản sử dụng',
              'Câu hỏi thường gặp',
              'Hỗ trợ khách hàng',
            ].map(label => (
              <li key={label}>
                <span className="text-gray-400 text-sm font-medium cursor-pointer hover:text-white transition-all duration-200">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Liên hệ */}
        <div>
          <h4 className="text-white font-bold text-sm mb-5 flex items-center gap-2">
            <span className="w-1 h-4 rounded-full" style={{ background: '#F8C8DC' }}></span>
            Thông Tin Liên Hệ
          </h4>
          <div className="space-y-3">
            {[
              ['Địa chỉ',    '123 Nguyễn Trãi, Q.1, TP.HCM'],
              ['Hotline',    '0123 456 789'],
              ['Email',      'contact@skincarevn.vn'],
              ['Giờ mở cửa','9:00 – 21:00, Thứ 2 – CN'],
            ].map(([label, value]) => (
              <p key={label} className="text-sm text-gray-400">
                <span className="text-gray-500 font-semibold">{label}:</span>{' '}
                <span className="font-medium">{value}</span>
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/8 py-5">
        <div className="max-w-screen-xl mx-auto px-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-gray-500 text-xs font-medium">
            © 2024 <strong className="text-primary">SkincareVN</strong> — Mỹ phẩm chính hãng. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5">
            <span className="text-gray-600 text-xs">Thanh toán an toàn:</span>
            {['Visa', 'ATM', 'MoMo'].map((label, i) => (
              <span key={i} className="px-2 h-5 bg-white/10 rounded flex items-center justify-center text-[10px] font-semibold text-gray-400">{label}</span>
            ))}
          </div>
        </div>
        <div className="max-w-screen-xl mx-auto px-6 pt-3 mt-3 border-t border-white/5 flex items-center justify-between flex-wrap gap-2">
          <p className="text-gray-500 text-xs font-medium">
            Vũ Văn An – Nhóm 10 – 21103100559
          </p>
          <a href="/admin/login"
             className="text-[11px] font-semibold px-3 py-1 rounded-full transition-all"
             style={{ color: 'rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.04)' }}
             onMouseOver={e => { e.currentTarget.style.color='rgba(233,30,140,0.7)'; e.currentTarget.style.background='rgba(233,30,140,0.08)'; }}
             onMouseOut={e  => { e.currentTarget.style.color='rgba(255,255,255,0.2)'; e.currentTarget.style.background='rgba(255,255,255,0.04)'; }}>
            Admin
          </a>
        </div>
      </div>
    </footer>
  );
}
