import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { fmt } from '../lib/api';

export default function ProductCard({ product: p }) {
  const navigate      = useNavigate();
  const { addToCart } = useCart();
  const effective     = p.discount_price || p.price;
  const savePct       = p.discount_price ? Math.round((1 - p.discount_price / p.price) * 100) : 0;

  return (
    <div className="product-card group" onClick={() => navigate(`/products/${p.id}`)}>

      {/* Image */}
      <div className="relative overflow-hidden bg-gray-50" style={{ aspectRatio: '1' }}>
        <img src={p.image} alt={p.name} loading="lazy"
             className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {p.is_new        === 1 && <span className="badge bg-emerald-500 text-white">MỚI</span>}
          {p.is_bestseller === 1 && <span className="badge bg-orange-500 text-white">HOT</span>}
          {p.is_sale       === 1 && <span className="badge text-white" style={{ background: '#F8C8DC' }}>SALE</span>}
        </div>

        {savePct > 0 && (
          <div className="absolute top-2.5 right-2.5">
            <span className="badge text-white font-extrabold" style={{ background: '#F8C8DC' }}>
              -{savePct}%
            </span>
          </div>
        )}

        {/* Overlay */}
        <div className="product-overlay">
          <button
            className="w-full bg-white font-bold text-sm py-2.5 rounded-xl
                       hover:bg-pink-50 transition-all flex items-center justify-center gap-2"
            style={{ color: '#F8C8DC' }}
            onClick={e => { e.stopPropagation(); addToCart(p, 1); }}
          >
            Thêm vào giỏ
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5">
        {p.cat_name && (
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1.5 font-semibold">{p.cat_name}</p>
        )}
        <p className="text-sm font-semibold text-gray-800 leading-snug mb-2.5 line-clamp-2">{p.name}</p>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-base font-extrabold" style={{ color: '#F8C8DC' }}>{fmt(effective)}</span>
          {p.discount_price && (
            <span className="text-xs text-gray-400 line-through font-medium">{fmt(p.price)}</span>
          )}
        </div>
        {p.stock <= 5 && p.stock > 0 && (
          <p className="text-[10px] text-orange-500 font-semibold mt-1">Chỉ còn {p.stock} sản phẩm!</p>
        )}
      </div>
    </div>
  );
}
