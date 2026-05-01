import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api, fmt } from '../lib/api';
import { useCart } from '../contexts/CartContext';
import ProductCard from '../components/ProductCard';

const ACCENT = '#F8C8DC';

export default function ProductDetail() {
  const { id }        = useParams();
  const navigate      = useNavigate();
  const { addToCart } = useCart();
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty,     setQty]     = useState(1);
  const [tab,     setTab]     = useState('desc');
  const [notif,   setNotif]   = useState('');

  useEffect(() => {
    setLoading(true);
    api.get(`/products/${id}`)
      .then(setData)
      .catch(() => navigate('/products'))
      .finally(() => setLoading(false));
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return (
    <div className="text-center py-24 text-gray-400">
      <div className="inline-block w-10 h-10 border-4 border-pink-100 border-t-primary rounded-full animate-spin mb-4"
           style={{ borderTopColor: ACCENT }}></div>
      <p className="text-sm font-medium">Đang tải...</p>
    </div>
  );
  if (!data) return null;

  const { product: p, related } = data;
  const effective = p.discount_price || p.price;
  const savePct   = p.discount_price ? Math.round((1 - p.discount_price / p.price) * 100) : 0;

  function handleAddToCart() {
    addToCart(p, qty);
    setNotif(`✅ Đã thêm "${p.name}" vào giỏ hàng!`);
    setTimeout(() => setNotif(''), 3000);
  }

  return (
    <div className="animate-fade-up">
      {/* Breadcrumb */}
      <nav className="text-xs text-gray-400 mb-5 flex items-center gap-1.5 flex-wrap font-medium">
        <Link to="/" className="hover:text-primary transition-colors">Trang Chủ</Link>
        <span className="text-gray-300">›</span>
        <Link to="/products" className="hover:text-primary transition-colors">Sản Phẩm</Link>
        {p.cat_name && (
          <>
            <span className="text-gray-300">›</span>
            <Link to={`/products?category=${p.cat_id}`} className="hover:text-primary transition-colors">{p.cat_name}</Link>
          </>
        )}
        <span className="text-gray-300">›</span>
        <span className="text-gray-600 truncate max-w-xs">{p.name}</span>
      </nav>

      {notif && <div className="alert-success mb-5">{notif}</div>}

      {/* Main card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 mb-6"
           style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.07)' }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Image */}
          <div className="aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
            <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {/* Badges */}
            <div className="flex gap-2 flex-wrap mb-3">
              {p.is_new        === 1 && <span className="badge bg-emerald-100 text-emerald-700">✨ Mới</span>}
              {p.is_bestseller === 1 && <span className="badge bg-orange-100 text-orange-700">🔥 Bán Chạy</span>}
              {p.is_sale       === 1 && <span className="badge bg-pink-100 font-bold" style={{ color: ACCENT }}>🏷️ Giảm Giá</span>}
              {p.cat_name && (
                <span className="badge bg-violet-100 text-violet-700">{p.cat_name}</span>
              )}
            </div>

            <h1 className="text-2xl font-extrabold text-gray-800 leading-snug mb-5">{p.name}</h1>

            {/* Price */}
            <div className="flex items-end gap-3 mb-5 pb-5 border-b border-gray-100">
              <span className="text-3xl font-extrabold" style={{ color: ACCENT }}>{fmt(effective)}</span>
              {p.discount_price && (
                <div className="flex flex-col gap-0.5 pb-0.5">
                  <span className="text-sm text-gray-400 line-through font-medium">{fmt(p.price)}</span>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-pink-100"
                        style={{ color: ACCENT }}>
                    Tiết kiệm {savePct}%
                  </span>
                </div>
              )}
            </div>

            <p className="text-sm text-gray-500 leading-relaxed mb-5 font-medium">{p.description}</p>

            {/* Stock */}
            <p className="text-sm mb-5 font-semibold">
              {p.stock > 0
                ? <span className="text-emerald-600">✅ Còn hàng
                    <span className="text-gray-400 font-normal ml-1">({p.stock} sản phẩm)</span>
                  </span>
                : <span className="text-rose-500">❌ Hết hàng</span>
              }
            </p>

            {/* Qty + Add to cart */}
            {p.stock > 0 && (
              <div className="flex items-center gap-4 mb-6 flex-wrap">
                <div className="flex items-center border-2 border-gray-100 rounded-2xl overflow-hidden"
                     style={{ background: '#F8F4F7' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}
                          className="w-11 h-11 flex items-center justify-center text-xl font-bold
                                     hover:text-white transition-all border-none cursor-pointer"
                          style={{ color: ACCENT, background: 'transparent' }}
                          onMouseOver={e => e.currentTarget.style.background=ACCENT}
                          onMouseOut={e  => e.currentTarget.style.background='transparent'}>
                    −
                  </button>
                  <span className="w-12 text-center font-extrabold text-base">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(p.stock, q + 1))}
                          className="w-11 h-11 flex items-center justify-center text-xl font-bold
                                     hover:text-white transition-all border-none cursor-pointer"
                          style={{ color: ACCENT, background: 'transparent' }}
                          onMouseOver={e => e.currentTarget.style.background=ACCENT}
                          onMouseOut={e  => e.currentTarget.style.background='transparent'}>
                    +
                  </button>
                </div>
                <button onClick={handleAddToCart} className="btn-primary flex-1 sm:flex-none py-3 px-6">
                  🛒 Thêm vào giỏ hàng
                </button>
              </div>
            )}

            {/* Shipping info */}
            <div className="rounded-2xl p-4 border border-gray-100 bg-gray-50 text-sm text-gray-500 space-y-2">
              <p className="flex items-center gap-2 font-medium">🚚 <span><strong>Miễn phí ship</strong> đơn từ 300.000đ</span></p>
              <p className="flex items-center gap-2 font-medium">↩️ <span><strong>Đổi trả 7 ngày</strong> nếu có lỗi sản phẩm</span></p>
              <p className="flex items-center gap-2 font-medium">✅ <span><strong>100% chính hãng</strong> có tem kiểm định</span></p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-10 border-t-2 border-gray-100 pt-7">
          <div className="flex gap-2 flex-wrap mb-6">
            {[['desc','📋 Mô Tả'],['ingredients','🧪 Thành Phần'],['how','📖 Cách Dùng']].map(([key, label]) => (
              <button key={key} onClick={() => setTab(key)}
                      className={`px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all cursor-pointer ${
                        tab === key ? 'text-white' : 'border-gray-100 text-gray-500 bg-white hover:border-pink-200 hover:text-primary'
                      }`}
                      style={tab === key ? { background: ACCENT, borderColor: ACCENT } : {}}>
                {label}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-600 leading-relaxed font-medium min-h-16">
            {tab === 'desc'        && <p>{p.description  || 'Đang cập nhật thông tin...'}</p>}
            {tab === 'ingredients' && <p>{p.ingredients  || 'Đang cập nhật thông tin...'}</p>}
            {tab === 'how'         && <p>{p.how_to_use   || 'Đang cập nhật thông tin...'}</p>}
          </div>
        </div>
      </div>

      {/* Related */}
      {related?.length > 0 && (
        <div>
          <div className="section-title">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-lg"
                 style={{ background: 'linear-gradient(135deg,#F8C8DC,#F0A8C8)' }}>
              <span style={{ filter: 'brightness(0) invert(1)' }}>💖</span>
            </div>
            Sản Phẩm Liên Quan
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map(r => <ProductCard key={r.id} product={r} />)}
          </div>
        </div>
      )}
    </div>
  );
}
