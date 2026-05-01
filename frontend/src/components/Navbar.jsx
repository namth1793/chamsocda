import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const CATEGORIES = [
  { id: 1, name: 'Sữa Rửa Mặt' },
  { id: 2, name: 'Toner & Essence' },
  { id: 3, name: 'Serum & Ampoule' },
  { id: 4, name: 'Kem Dưỡng Ẩm' },
  { id: 5, name: 'Kem Chống Nắng' },
  { id: 6, name: 'Mặt Nạ' },
];

const NAV_GRADIENT = 'linear-gradient(135deg, #F8C8DC 0%, #F0A8C8 100%)';

export default function Navbar() {
  const { user, logout }      = useAuth();
  const { cartCount }         = useCart();
  const navigate              = useNavigate();
  const location              = useLocation();
  const [q, setQ]             = useState('');
  const [catOpen, setCatOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/products?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50" style={{ boxShadow: '0 2px 20px rgba(248,200,220,0.45)' }}>

      {/* ===== BANNER ===== */}
      <div className="bg-white border-b border-pink-100">
        <div className="max-w-screen-xl mx-auto px-5 flex items-center justify-between py-3 gap-4">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="leading-tight">
              <h1 className="text-lg font-extrabold tracking-tight"
                  style={{ background: 'linear-gradient(135deg,#F8C8DC,#C890B0)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                SkincareVN
              </h1>
              <p className="text-[11px] text-gray-400 font-medium">Mỹ Phẩm Chính Hãng Cao Cấp</p>
            </div>
          </Link>

          {/* Search (desktop) */}
          <form onSubmit={handleSearch}
                className="hidden md:flex items-center gap-2 flex-1 max-w-md
                           bg-gray-50 border-2 border-gray-100 rounded-full px-4 py-2.5
                           focus-within:border-pink-200 focus-within:bg-white transition-all">
            <input value={q} onChange={e => setQ(e.target.value)}
                   placeholder="Tìm sản phẩm, thương hiệu..."
                   className="flex-1 bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400 font-medium" />
            {q && (
              <button type="button" onClick={() => setQ('')}
                      className="text-gray-400 hover:text-gray-600 text-xs">✕</button>
            )}
          </form>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {user ? (
              <>
                <span className="hidden lg:flex items-center gap-1.5 text-sm text-gray-500 px-3 py-1.5
                                 bg-gray-50 rounded-full border border-gray-100 font-medium">
                  Xin chào, <strong className="text-gray-700">{user.username}</strong>
                </span>
                <button onClick={logout} className="btn-ghost text-xs px-4 py-2">
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost text-xs px-4 py-2 hidden sm:flex">
                  Đăng nhập
                </Link>
                <Link to="/register" className="btn-primary text-xs px-4 py-2">
                  Đăng ký
                </Link>
              </>
            )}

            <Link to="/cart"
                  className="relative flex items-center gap-1.5 btn-primary text-xs px-4 py-2.5">
              <span className="hidden sm:inline font-semibold">Giỏ hàng</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-white text-xs font-bold
                                  w-5 h-5 rounded-full flex items-center justify-center shadow border border-pink-100"
                      style={{ color: '#F8C8DC' }}>
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* ===== NAV BAR ===== */}
      <nav style={{ background: NAV_GRADIENT }}>
        <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-center h-11 gap-0.5 overflow-x-auto">

          <Link to="/" className={`top-menu-link ${isActive('/') ? 'active' : ''}`}>
            Trang Chủ
          </Link>

          {/* Dropdown Sản Phẩm */}
          <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
            <Link to="/products" className={`top-menu-link ${location.pathname === '/products' ? 'active' : ''}`}>
              Sản Phẩm <span className="text-white/60 text-xs ml-0.5">▾</span>
            </Link>
            {catOpen && (
              <div className="absolute top-full left-0 bg-white rounded-2xl min-w-56 py-2 z-50
                              border border-gray-100 mt-1"
                   style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.13)' }}>
                <Link to="/products"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-700 font-semibold
                                 hover:bg-rose-50 hover:text-primary transition-all rounded-xl mx-1">
                  Tất cả sản phẩm
                </Link>
                <div className="border-t border-gray-100 my-1.5 mx-3" />
                {CATEGORIES.map(c => (
                  <Link key={c.id} to={`/products?category=${c.id}`}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-gray-600 font-medium
                                   hover:bg-rose-50 hover:text-primary hover:pl-6 transition-all duration-150 rounded-xl mx-1">
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/products?filter=new"        className="top-menu-link">Hàng Mới</Link>
          <Link to="/products?filter=bestseller"  className="top-menu-link">Bán Chạy</Link>
          <Link to="/products?filter=sale"        className="top-menu-link">Khuyến Mãi</Link>
          <Link to="/contact" className={`top-menu-link ${isActive('/contact') ? 'active' : ''}`}>
            Liên Hệ
          </Link>

          {/* Mobile search */}
          <form onSubmit={handleSearch}
                className="md:hidden ml-4 flex items-center gap-1 bg-white/15 border border-white/25
                           rounded-full px-3 py-1">
            <input value={q} onChange={e => setQ(e.target.value)}
                   placeholder="Tìm kiếm..."
                   className="bg-transparent text-white placeholder-white/70 text-xs outline-none w-28" />
            <button type="submit" className="text-white/80 text-xs">Tìm</button>
          </form>
        </div>
      </nav>
    </header>
  );
}
