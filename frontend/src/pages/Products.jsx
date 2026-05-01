import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { api } from '../lib/api';
import ProductCard from '../components/ProductCard';

const PER_PAGE = 9;

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [data,    setData]    = useState({ products: [], total: 0, totalPages: 0 });
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || '';
  const filter   = searchParams.get('filter')   || '';
  const price    = searchParams.get('price')    || '';
  const sort     = searchParams.get('sort')     || 'newest';
  const q        = searchParams.get('q')        || '';
  const page     = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ limit: PER_PAGE, page });
    if (category) params.set('category', category);
    if (filter)   params.set('filter',   filter);
    if (price)    params.set('price',    price);
    if (sort)     params.set('sort',     sort);
    if (q)        params.set('q',        q);

    api.get(`/products?${params}`)
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, filter, price, sort, q, page]);

  function setParam(key, val) {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val); else p.delete(key);
    p.delete('page');
    setSearchParams(p);
  }

  const chips = [
    { label: 'Tất cả',       active: !filter,                    onClick: () => setParam('filter', '') },
    { label: '✨ Mới',        active: filter === 'new',           onClick: () => setParam('filter', 'new') },
    { label: '🔥 Bán Chạy',  active: filter === 'bestseller',    onClick: () => setParam('filter', 'bestseller') },
    { label: '🏷️ Sale',      active: filter === 'sale',          onClick: () => setParam('filter', 'sale') },
  ];

  const titleMap = { new: 'Hàng Mới', bestseller: 'Bán Chạy', sale: 'Giảm Giá' };
  const pageTitle = q ? `Kết quả: "${q}"` : (filter ? titleMap[filter] : 'Tất Cả Sản Phẩm');

  return (
    <div className="animate-fade-up">

      {/* Header */}
      <div className="flex items-center justify-between mb-5 pb-4 border-b-2 border-gray-100">
        <h1 className="text-xl font-extrabold text-gray-800 flex items-center gap-2">
          📦 {pageTitle}
          {data.total > 0 && (
            <span className="text-sm font-semibold text-gray-400 ml-1">
              ({data.total} sản phẩm)
            </span>
          )}
        </h1>
        {q && (
          <Link to="/products" className="text-xs text-gray-400 hover:text-primary transition-colors font-medium">
            ✕ Xóa tìm kiếm
          </Link>
        )}
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-2xl p-4 mb-6 border border-gray-100 flex flex-wrap items-center gap-3"
           style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
        <div className="flex gap-2 flex-wrap">
          {chips.map(c => (
            <button key={c.label} onClick={c.onClick}
                    className={`text-xs font-semibold px-4 py-2 rounded-full border-2 transition-all ${
                      c.active
                        ? 'text-white border-primary'
                        : 'border-gray-100 text-gray-500 bg-white hover:border-primary hover:text-primary'
                    }`}
                    style={c.active ? { background: '#F8C8DC', borderColor: '#F8C8DC' } : {}}>
              {c.label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-xs text-gray-400 font-medium hidden sm:block">Sắp xếp:</span>
          <select value={sort} onChange={e => setParam('sort', e.target.value)}
                  className="text-sm border-2 border-gray-100 rounded-xl px-3 py-2 outline-none
                             focus:border-pink-200 bg-white cursor-pointer font-medium text-gray-600">
            <option value="newest">Mới nhất</option>
            <option value="price_asc">Giá: Thấp → Cao</option>
            <option value="price_desc">Giá: Cao → Thấp</option>
            <option value="name_asc">Tên A–Z</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-24 text-gray-400">
          <div className="inline-block w-10 h-10 border-4 border-pink-100 border-t-primary rounded-full animate-spin mb-4"
               style={{ borderTopColor: '#F8C8DC' }}></div>
          <p className="text-sm font-medium">Đang tải sản phẩm...</p>
        </div>
      ) : data.products.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100"
             style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-lg font-bold text-gray-500 mb-2">Không tìm thấy sản phẩm</h3>
          <p className="text-sm text-gray-400 mb-5">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
          <Link to="/products" className="btn-primary">Xem tất cả sản phẩm</Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {data.products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10 flex-wrap">
              {page > 1 && (
                <button onClick={() => setParam('page', String(page - 1))}
                        className="w-10 h-10 rounded-xl border-2 border-gray-100 text-gray-500 font-bold
                                   hover:border-primary hover:text-primary transition-all bg-white">
                  ‹
                </button>
              )}
              {Array.from({ length: data.totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => setParam('page', String(n))}
                        className={`w-10 h-10 rounded-xl border-2 font-bold text-sm transition-all ${
                          n === page
                            ? 'text-white'
                            : 'border-gray-100 text-gray-600 bg-white hover:border-primary hover:text-primary'
                        }`}
                        style={n === page ? { background: '#F8C8DC', borderColor: '#F8C8DC' } : {}}>
                  {n}
                </button>
              ))}
              {page < data.totalPages && (
                <button onClick={() => setParam('page', String(page + 1))}
                        className="w-10 h-10 rounded-xl border-2 border-gray-100 text-gray-500 font-bold
                                   hover:border-primary hover:text-primary transition-all bg-white">
                  ›
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
