import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { fmt } from '../lib/api';

const ACCENT = '#F8C8DC';

export default function Cart() {
  const { items, cartTotal, shipping, grandTotal, updateQty, removeFromCart, clearCart } = useCart();

  if (items.length === 0) return (
    <div className="animate-fade-up">
      <h1 className="text-xl font-extrabold text-gray-800 mb-6 pb-4 border-b-2 border-gray-100">Giỏ Hàng</h1>
      <div className="text-center py-20 bg-white rounded-3xl border border-gray-100"
           style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
        <h3 className="text-xl font-bold text-gray-500 mb-2">Giỏ hàng của bạn đang trống</h3>
        <p className="text-gray-400 text-sm mb-7 font-medium">Hãy thêm sản phẩm yêu thích vào giỏ nhé!</p>
        <Link to="/products" className="btn-primary">Mua sắm ngay</Link>
      </div>
    </div>
  );

  return (
    <div className="animate-fade-up">
      <div className="flex items-center justify-between mb-6 pb-4 border-b-2 border-gray-100">
        <h1 className="text-xl font-extrabold text-gray-800">
          Giỏ Hàng
          <span className="text-sm font-semibold text-gray-400 ml-2">({items.length} sản phẩm)</span>
        </h1>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden mb-5"
           style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
        <div className="hidden sm:grid grid-cols-[80px_1fr_140px_140px_150px_44px] gap-4 px-6 py-3.5
                        text-xs font-extrabold uppercase tracking-wider text-white"
             style={{ background: 'linear-gradient(135deg,#F8C8DC,#F0A8C8)' }}>
          <span>Ảnh</span>
          <span>Sản phẩm</span>
          <span>Đơn giá</span>
          <span>Số lượng</span>
          <span>Thành tiền</span>
          <span></span>
        </div>

        {items.map(item => (
          <div key={item.id}
               className="grid grid-cols-[70px_1fr_auto] sm:grid-cols-[80px_1fr_140px_140px_150px_44px]
                          gap-3 sm:gap-4 px-4 sm:px-6 py-4 border-b border-gray-100 last:border-0
                          hover:bg-gray-50/60 transition-colors items-center">
            <Link to={`/products/${item.id}`}>
              <img src={item.image} alt={item.name}
                   className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl border border-gray-100" />
            </Link>

            <div className="col-span-2 sm:col-span-1">
              <Link to={`/products/${item.id}`}
                    className="font-semibold text-sm text-gray-800 hover:text-primary line-clamp-2 transition-colors">
                {item.name}
              </Link>
              <p className="text-xs text-gray-400 mt-1 font-medium sm:hidden">{fmt(item.price)} × {item.qty}</p>
            </div>

            <span className="hidden sm:block font-semibold text-sm" style={{ color: ACCENT }}>
              {fmt(item.price)}
            </span>

            <div className="hidden sm:flex items-center border-2 border-gray-100 rounded-xl overflow-hidden w-fit"
                 style={{ background: '#F8F4F7' }}>
              <button onClick={() => updateQty(item.id, item.qty - 1)}
                      className="w-9 h-9 flex items-center justify-center text-lg font-bold
                                 hover:text-white transition-all border-none cursor-pointer"
                      style={{ color: ACCENT, background: 'transparent' }}
                      onMouseOver={e => e.currentTarget.style.background=ACCENT}
                      onMouseOut={e  => e.currentTarget.style.background='transparent'}>
                −
              </button>
              <span className="w-10 text-center font-extrabold text-sm">{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}
                      className="w-9 h-9 flex items-center justify-center text-lg font-bold
                                 hover:text-white transition-all border-none cursor-pointer"
                      style={{ color: ACCENT, background: 'transparent' }}
                      onMouseOver={e => e.currentTarget.style.background=ACCENT}
                      onMouseOut={e  => e.currentTarget.style.background='transparent'}>
                +
              </button>
            </div>

            <span className="hidden sm:block font-extrabold text-sm" style={{ color: ACCENT }}>
              {fmt(item.price * item.qty)}
            </span>

            <button onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-white hover:bg-red-400 transition-all rounded-xl
                               w-9 h-9 flex items-center justify-center text-base border-none cursor-pointer bg-transparent">
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Link to="/products" className="btn-ghost text-sm px-5 py-2.5">
          ← Tiếp tục mua sắm
        </Link>
        <button onClick={clearCart}
                className="px-5 py-2.5 border-2 border-red-200 rounded-full text-sm font-semibold
                           text-red-500 hover:bg-red-50 transition-all cursor-pointer bg-white">
          Xóa tất cả
        </button>
      </div>

      {/* Summary */}
      <div className="bg-white rounded-3xl p-7 border border-gray-100 max-w-md ml-auto"
           style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.08)' }}>
        <h3 className="text-base font-extrabold text-gray-800 mb-5">Tóm Tắt Đơn Hàng</h3>

        <div className="space-y-3.5 text-sm">
          <div className="flex justify-between py-2.5 border-b border-gray-100">
            <span className="text-gray-500 font-medium">Tạm tính ({items.length} sản phẩm)</span>
            <span className="font-semibold">{fmt(cartTotal)}</span>
          </div>
          <div className="flex justify-between py-2.5 border-b border-gray-100">
            <span className="text-gray-500 font-medium">Phí vận chuyển</span>
            {shipping === 0
              ? <span className="font-semibold text-emerald-600">Miễn phí</span>
              : <span className="font-semibold">{fmt(shipping)}</span>
            }
          </div>
          <div className="flex justify-between pt-2 text-lg font-extrabold">
            <span className="text-gray-800">Tổng cộng</span>
            <span style={{ color: ACCENT }}>{fmt(grandTotal)}</span>
          </div>
        </div>

        {shipping > 0 && (
          <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-100 text-xs text-amber-700 font-medium">
            Mua thêm <strong>{fmt(300000 - cartTotal)}</strong> để được miễn phí vận chuyển!
          </div>
        )}

        <button className="btn-primary w-full mt-5 py-3.5 text-base"
                onClick={() => alert(`Tổng thanh toán: ${fmt(grandTotal)}\n(Tính năng thanh toán đang phát triển)`)}>
          Thanh Toán Ngay
        </button>

        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-gray-400 font-medium">
          <span>SSL bảo mật</span>
          <span>Hàng chính hãng</span>
        </div>
      </div>
    </div>
  );
}
