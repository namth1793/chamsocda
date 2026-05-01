import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import ProductCard from '../components/ProductCard';

function SectionTitle({ label, filterKey }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="section-title">
        <span className="w-1 h-6 rounded-full flex-shrink-0" style={{ background: '#F8C8DC' }}></span>
        <span className="text-gray-800">{label}</span>
      </h2>
      <Link to={`/products?filter=${filterKey}`}
            className="text-sm font-semibold flex items-center gap-1.5 px-4 py-1.5 rounded-full
                       border-2 border-pink-200 transition-all hover:bg-primary hover:text-white hover:border-primary"
            style={{ color: '#F8C8DC' }}>
        Xem tất cả →
      </Link>
    </div>
  );
}

function Section({ title, filterKey, products }) {
  if (!products.length) return null;
  return (
    <div className="mb-12">
      <SectionTitle label={title} filterKey={filterKey} />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

const STATS = [
  { value: '100+',     label: 'Sản phẩm' },
  { value: '100%',     label: 'Chính hãng' },
  { value: 'Miễn phí', label: 'Đơn từ 300k' },
  { value: '4.9/5',   label: 'Đánh giá' },
];

const CATEGORIES = [
  { id: 1, name: 'Sữa Rửa Mặt',    color: '#E0F2FE' },
  { id: 2, name: 'Toner & Essence',  color: '#F0F9FF' },
  { id: 3, name: 'Serum & Ampoule',  color: '#FDF4FF' },
  { id: 4, name: 'Kem Dưỡng Ẩm',    color: '#ECFDF5' },
  { id: 5, name: 'Kem Chống Nắng',   color: '#FFFBEB' },
  { id: 6, name: 'Mặt Nạ',           color: '#FFF0F7' },
];

export default function Home() {
  const [newProds,  setNew]  = useState([]);
  const [bestProds, setBest] = useState([]);
  const [saleProds, setSale] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products?filter=new&limit=8'),
      api.get('/products?filter=bestseller&limit=8'),
      api.get('/products?filter=sale&limit=8'),
    ]).then(([n, b, s]) => {
      setNew(n.products);
      setBest(b.products);
      setSale(s.products);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="animate-fade-up">

      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden mb-10 text-white"
           style={{ background: 'linear-gradient(135deg,#F8C8DC 0%,#F0A8C8 40%,#8B5CF6 100%)', minHeight: 220 }}>
        <div className="absolute -right-8 -top-8 w-44 h-44 rounded-full bg-white/8" />
        <div className="absolute -right-4 -bottom-8 w-32 h-32 rounded-full bg-white/6" />
        <div className="absolute right-24 top-8 w-20 h-20 rounded-full bg-white/5" />

        <div className="relative px-8 sm:px-12 py-12 max-w-lg">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-green-300 animate-pulse"></span>
            Hàng chính hãng – Giao hàng toàn quốc
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-3 leading-tight">
            Làn Da Đẹp<br />
            <span className="text-yellow-200">Bắt Đầu Từ Đây</span>
          </h2>
          <p className="text-white/85 mb-6 text-sm sm:text-base font-medium">
            Mỹ phẩm chăm sóc da cao cấp từ các thương hiệu uy tín hàng đầu thế giới
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/products"
                  className="inline-flex items-center gap-2 bg-white font-bold text-sm px-6 py-3 rounded-full
                             transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  style={{ color: '#F8C8DC' }}>
              Mua sắm ngay
            </Link>
            <Link to="/products?filter=sale"
                  className="inline-flex items-center gap-2 bg-white/20 border border-white/30 backdrop-blur-sm
                             font-semibold text-sm px-6 py-3 rounded-full transition-all hover:bg-white/30 text-white">
              Xem khuyến mãi
            </Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
        {STATS.map(({ value, label }) => (
          <div key={label}
               className="bg-white rounded-2xl p-4 text-center border border-gray-100 hover:-translate-y-0.5 transition-transform"
               style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <div className="text-lg font-extrabold mb-0.5" style={{ color: '#F8C8DC' }}>{value}</div>
            <div className="text-xs text-gray-400 font-medium">{label}</div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="section-title">
            <span className="w-1 h-6 rounded-full flex-shrink-0" style={{ background: '#F8C8DC' }}></span>
            Danh Mục Nổi Bật
          </h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {CATEGORIES.map(cat => (
            <Link key={cat.id} to={`/products?category=${cat.id}`}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl border border-gray-100
                             text-center transition-all hover:-translate-y-1 hover:border-pink-200 hover:shadow-rose"
                  style={{ background: cat.color }}>
              <span className="text-xs font-semibold text-gray-600 leading-tight">{cat.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Product sections */}
      {loading ? (
        <div className="text-center py-24 text-gray-400">
          <div className="inline-block w-10 h-10 border-4 border-pink-200 border-t-primary rounded-full animate-spin mb-4"
               style={{ borderTopColor: '#F8C8DC' }}></div>
          <p className="text-sm font-medium">Đang tải sản phẩm...</p>
        </div>
      ) : (
        <>
          <Section title="Sản Phẩm Mới"  filterKey="new"        products={newProds}  />
          <Section title="Bán Chạy Nhất" filterKey="bestseller" products={bestProds} />
          <Section title="Đang Giảm Giá" filterKey="sale"       products={saleProds} />
        </>
      )}

      {/* CTA Banner */}
      <div className="rounded-3xl p-8 sm:p-10 text-center border border-green-100 mb-2"
           style={{ background: 'linear-gradient(135deg,#ECFDF5,#D1FAE5)' }}>
        <h3 className="text-xl font-bold text-gray-700 mb-2">Không biết chọn sản phẩm nào?</h3>
        <p className="text-gray-500 text-sm mb-5 font-medium max-w-md mx-auto">
          Chat với <strong>SkinBot AI</strong> để được tư vấn miễn phí theo loại da của bạn — ngay góc phải màn hình!
        </p>
        <Link to="/contact" className="btn-primary">
          Liên hệ trực tiếp
        </Link>
      </div>
    </div>
  );
}
