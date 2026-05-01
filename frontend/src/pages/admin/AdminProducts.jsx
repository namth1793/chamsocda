import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5013/api';

function adminFetch(path, options = {}) {
  const token = localStorage.getItem('admin_token');
  const headers = { ...(options.headers || {}) };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return fetch(`${BASE}${path}`, { ...options, headers });
}

const EMPTY_FORM = {
  category_id: '', name: '', description: '', ingredients: '', how_to_use: '',
  price: '', discount_price: '', image: '', stock: '100',
  is_new: false, is_bestseller: false, is_sale: false,
};

export default function AdminProducts() {
  const navigate     = useNavigate();
  const [products, setProducts]   = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal]         = useState(0);
  const [page, setPage]           = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [q, setQ]                 = useState('');
  const [loading, setLoading]     = useState(true);

  // Modal
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId]       = useState(null);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [saving, setSaving]       = useState(false);
  const [formError, setFormError] = useState('');

  // Upload
  const [uploading, setUploading]   = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileRef = useRef(null);

  // Delete confirm
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const adminUser = (() => { try { return JSON.parse(localStorage.getItem('admin_user')); } catch { return null; } })();

  function logout() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    navigate('/admin/login');
  }

  async function loadProducts() {
    if (!localStorage.getItem('admin_token')) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({ page, limit: 15 });
      if (q) params.set('q', q);
      const res  = await adminFetch(`/admin/products?${params}`);
      if (res.status === 401) { logout(); return; }
      const data = await res.json();
      setProducts(data.products || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
    } finally {
      setLoading(false);
    }
  }

  async function loadCategories() {
    const res  = await adminFetch('/admin/categories');
    const data = await res.json();
    setCategories(data);
  }

  useEffect(() => {
    if (!localStorage.getItem('admin_token')) { navigate('/admin/login'); return; }
    loadCategories();
  }, []);

  useEffect(() => { loadProducts(); }, [page, q]);

  // ── Upload ảnh ────────────────────────────────────────────────────
  async function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setUploadError('');
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res  = await adminFetch('/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setForm(p => ({ ...p, image: data.url }));
    } catch (err) {
      setUploadError(err.message);
    } finally {
      setUploading(false);
    }
  }

  // ── Mở form tạo mới ──────────────────────────────────────────────
  function openCreate() {
    setEditId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setUploadError('');
    setShowModal(true);
  }

  // ── Mở form chỉnh sửa ────────────────────────────────────────────
  function openEdit(p) {
    setEditId(p.id);
    setForm({
      category_id:  String(p.category_id || ''),
      name:         p.name || '',
      description:  p.description || '',
      ingredients:  p.ingredients || '',
      how_to_use:   p.how_to_use || '',
      price:        String(p.price || ''),
      discount_price: p.discount_price ? String(p.discount_price) : '',
      image:        p.image || '',
      stock:        String(p.stock ?? 100),
      is_new:       p.is_new === 1,
      is_bestseller: p.is_bestseller === 1,
      is_sale:      p.is_sale === 1,
    });
    setFormError('');
    setUploadError('');
    setShowModal(true);
  }

  // ── Lưu (tạo hoặc cập nhật) ──────────────────────────────────────
  async function handleSave(e) {
    e.preventDefault();
    if (!form.name.trim()) { setFormError('Tên sản phẩm là bắt buộc'); return; }
    if (!form.price)       { setFormError('Giá là bắt buộc'); return; }
    setFormError('');
    setSaving(true);
    try {
      const body = JSON.stringify({
        ...form,
        price:          parseFloat(form.price),
        discount_price: form.discount_price ? parseFloat(form.discount_price) : null,
        stock:          parseInt(form.stock) || 0,
        category_id:    form.category_id ? parseInt(form.category_id) : null,
      });
      const url    = editId ? `/admin/products/${editId}` : '/admin/products';
      const method = editId ? 'PUT' : 'POST';
      const res    = await adminFetch(url, { method, headers: { 'Content-Type': 'application/json' }, body });
      const data   = await res.json();
      if (!res.ok) throw new Error(data.message);
      setShowModal(false);
      loadProducts();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // ── Xóa ──────────────────────────────────────────────────────────
  async function handleDelete() {
    setDeleting(true);
    try {
      await adminFetch(`/admin/products/${deleteId}`, { method: 'DELETE' });
      setDeleteId(null);
      loadProducts();
    } finally {
      setDeleting(false);
    }
  }

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const fmt = n => Number(n).toLocaleString('vi-VN') + 'đ';

  return (
    <div className="min-h-screen" style={{ background: '#F0EDF3' }}>

      {/* ── Header ── */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30"
              style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}>
        <div className="max-w-screen-xl mx-auto px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                 style={{ background: 'linear-gradient(135deg,#F8C8DC,#8B5CF6)' }}>🌸</div>
            <div>
              <h1 className="font-extrabold text-gray-800 text-base leading-tight">SkincareVN Admin</h1>
              <p className="text-xs text-gray-400 font-medium">Quản lý sản phẩm</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 font-medium hidden sm:block">
              👋 {adminUser?.fullname || adminUser?.username}
            </span>
            <a href="/" target="_blank"
               className="text-xs font-semibold px-3 py-1.5 rounded-full border-2 border-gray-200
                          text-gray-500 hover:border-primary hover:text-primary transition-all">
              🌐 Xem web
            </a>
            <button onClick={logout}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full border-2 border-red-200
                               text-red-500 hover:bg-red-50 transition-all bg-white cursor-pointer">
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <div className="max-w-screen-xl mx-auto px-4 py-6">

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl font-extrabold text-gray-800">📦 Danh Sách Sản Phẩm</h2>
            <p className="text-sm text-gray-400 font-medium mt-0.5">Tổng: {total} sản phẩm</p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search */}
            <div className="flex items-center gap-2 bg-white border-2 border-gray-100 rounded-full px-4 py-2
                            focus-within:border-pink-200 transition-all">
              <span className="text-gray-400 text-sm">🔍</span>
              <input value={q} onChange={e => { setQ(e.target.value); setPage(1); }}
                     placeholder="Tìm sản phẩm..."
                     className="bg-transparent text-sm outline-none font-medium text-gray-700 w-40 placeholder-gray-400" />
            </div>
            <button onClick={openCreate}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm text-white border-none cursor-pointer transition-all"
                    style={{ background: 'linear-gradient(135deg,#F8C8DC,#8B5CF6)', boxShadow: '0 4px 16px rgba(233,30,140,0.3)' }}
                    onMouseOver={e => e.currentTarget.style.transform='translateY(-1px)'}
                    onMouseOut={e  => e.currentTarget.style.transform=''}>
              ➕ Thêm sản phẩm
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
             style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          {loading ? (
            <div className="text-center py-20 text-gray-400">
              <div className="inline-block w-8 h-8 border-4 border-pink-100 rounded-full animate-spin mb-3"
                   style={{ borderTopColor: '#F8C8DC' }}></div>
              <p className="text-sm font-medium">Đang tải...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-3">📭</div>
              <p className="font-medium">Không có sản phẩm nào</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: 'linear-gradient(135deg,#F8C8DC,#F0A8C8)' }}>
                    {['ID','Ảnh','Tên sản phẩm','Danh mục','Giá','Tồn kho','Nhãn','Thao tác'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-white text-xs font-extrabold uppercase tracking-wide whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr key={p.id}
                        className="border-b border-gray-50 hover:bg-rose-50/40 transition-colors"
                        style={{ background: i % 2 === 0 ? 'white' : '#FDFCFE' }}>
                      <td className="px-4 py-3 text-gray-400 font-mono text-xs">{p.id}</td>
                      <td className="px-4 py-3">
                        <img src={p.image} alt={p.name}
                             className="w-12 h-12 object-cover rounded-xl border border-gray-100"
                             onError={e => { e.target.src='https://picsum.photos/seed/placeholder/100/100'; }} />
                      </td>
                      <td className="px-4 py-3 max-w-52">
                        <p className="font-semibold text-gray-800 line-clamp-2 leading-snug">{p.name}</p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-violet-100 text-violet-700">
                          {p.cat_name || '—'}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <p className="font-extrabold text-sm" style={{ color: '#F8C8DC' }}>{fmt(p.discount_price || p.price)}</p>
                        {p.discount_price && (
                          <p className="text-xs text-gray-400 line-through">{fmt(p.price)}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          p.stock > 10 ? 'bg-emerald-100 text-emerald-700' :
                          p.stock > 0  ? 'bg-amber-100 text-amber-700' :
                                         'bg-red-100 text-red-600'
                        }`}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 flex-wrap">
                          {p.is_new        === 1 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700">MỚI</span>}
                          {p.is_bestseller === 1 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-700">HOT</span>}
                          {p.is_sale       === 1 && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-pink-100" style={{ color: '#F8C8DC' }}>SALE</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex gap-2">
                          <button onClick={() => openEdit(p)}
                                  className="text-xs font-bold px-3 py-1.5 rounded-lg border-2 border-blue-200
                                             text-blue-600 hover:bg-blue-50 transition-all bg-white cursor-pointer">
                            ✏️ Sửa
                          </button>
                          <button onClick={() => setDeleteId(p.id)}
                                  className="text-xs font-bold px-3 py-1.5 rounded-lg border-2 border-red-200
                                             text-red-500 hover:bg-red-50 transition-all bg-white cursor-pointer">
                            🗑️ Xóa
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-2 mt-5">
            {page > 1 && (
              <button onClick={() => setPage(p => p - 1)}
                      className="w-9 h-9 rounded-xl border-2 border-gray-200 text-gray-600 font-bold
                                 hover:border-primary hover:text-primary transition-all bg-white cursor-pointer">‹</button>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
              <button key={n} onClick={() => setPage(n)}
                      className="w-9 h-9 rounded-xl border-2 font-bold text-sm transition-all cursor-pointer"
                      style={n === page
                        ? { background: '#F8C8DC', borderColor: '#F8C8DC', color: 'white' }
                        : { background: 'white', borderColor: '#e5e7eb', color: '#374151' }}>
                {n}
              </button>
            ))}
            {page < totalPages && (
              <button onClick={() => setPage(p => p + 1)}
                      className="w-9 h-9 rounded-xl border-2 border-gray-200 text-gray-600 font-bold
                                 hover:border-primary hover:text-primary transition-all bg-white cursor-pointer">›</button>
            )}
          </div>
        )}
      </div>

      {/* ── Modal tạo / chỉnh sửa ── */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
             style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}
             onClick={e => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
               style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.3)' }}>

            {/* Modal header */}
            <div className="flex items-center justify-between px-7 py-5 border-b border-gray-100 sticky top-0 bg-white rounded-t-3xl z-10">
              <h3 className="text-lg font-extrabold text-gray-800">
                {editId ? '✏️ Chỉnh sửa sản phẩm' : '➕ Thêm sản phẩm mới'}
              </h3>
              <button onClick={() => setShowModal(false)}
                      className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center
                                 text-gray-500 border-none cursor-pointer transition-all font-bold">
                ✕
              </button>
            </div>

            {/* Modal body */}
            <form onSubmit={handleSave} className="px-7 py-6 space-y-5">
              {formError && (
                <div className="bg-rose-50 text-rose-700 border-l-4 border-rose-400 px-4 py-3 rounded-xl text-sm font-medium">
                  ❌ {formError}
                </div>
              )}

              {/* Ảnh sản phẩm */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Ảnh sản phẩm</label>
                <div className="flex items-start gap-4">
                  {form.image ? (
                    <img src={form.image} alt="preview"
                         className="w-24 h-24 object-cover rounded-2xl border-2 border-gray-100 flex-shrink-0" />
                  ) : (
                    <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-200 flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl">🖼️</span>
                    </div>
                  )}
                  <div className="flex-1">
                    <button type="button" onClick={() => fileRef.current?.click()}
                            disabled={uploading}
                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-dashed text-sm font-semibold
                                       transition-all cursor-pointer bg-white w-full justify-center"
                            style={{ borderColor: '#F8C8DC', color: '#F8C8DC' }}
                            onMouseOver={e => !uploading && (e.currentTarget.style.background='#FFF0F7')}
                            onMouseOut={e  => (e.currentTarget.style.background='white')}>
                      {uploading ? '⏳ Đang upload...' : '📁 Chọn file ảnh (JPG, PNG, WebP, max 5MB)'}
                    </button>
                    <input ref={fileRef} type="file" accept="image/*" className="hidden"
                           onChange={handleFileChange} />
                    {uploadError && <p className="text-rose-500 text-xs mt-1.5 font-medium">⚠️ {uploadError}</p>}
                    {form.image && (
                      <p className="text-xs text-gray-400 mt-1.5 truncate font-medium">{form.image}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Thông tin cơ bản */}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">
                    Tên sản phẩm <span style={{ color: '#F8C8DC' }}>*</span>
                  </label>
                  <input value={form.name} onChange={e => set('name', e.target.value)}
                         placeholder="VD: CeraVe Hydrating Cleanser 236ml"
                         className="w-full px-4 py-2.5 border-2 rounded-xl text-sm outline-none font-medium transition-all"
                         style={{ borderColor: '#EDE0EA' }}
                         onFocus={e => e.target.style.borderColor='#F8C8DC'}
                         onBlur={e  => e.target.style.borderColor='#EDE0EA'} />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Danh mục</label>
                  <select value={form.category_id} onChange={e => set('category_id', e.target.value)}
                          className="w-full px-4 py-2.5 border-2 rounded-xl text-sm outline-none font-medium transition-all bg-white"
                          style={{ borderColor: '#EDE0EA' }}
                          onFocus={e => e.target.style.borderColor='#F8C8DC'}
                          onBlur={e  => e.target.style.borderColor='#EDE0EA'}>
                    <option value="">-- Chọn danh mục --</option>
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Tồn kho</label>
                  <input type="number" min="0" value={form.stock} onChange={e => set('stock', e.target.value)}
                         className="w-full px-4 py-2.5 border-2 rounded-xl text-sm outline-none font-medium transition-all"
                         style={{ borderColor: '#EDE0EA' }}
                         onFocus={e => e.target.style.borderColor='#F8C8DC'}
                         onBlur={e  => e.target.style.borderColor='#EDE0EA'} />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">
                    Giá gốc (đ) <span style={{ color: '#F8C8DC' }}>*</span>
                  </label>
                  <input type="number" min="0" value={form.price} onChange={e => set('price', e.target.value)}
                         placeholder="280000"
                         className="w-full px-4 py-2.5 border-2 rounded-xl text-sm outline-none font-medium transition-all"
                         style={{ borderColor: '#EDE0EA' }}
                         onFocus={e => e.target.style.borderColor='#F8C8DC'}
                         onBlur={e  => e.target.style.borderColor='#EDE0EA'} />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Giá khuyến mãi (đ)</label>
                  <input type="number" min="0" value={form.discount_price} onChange={e => set('discount_price', e.target.value)}
                         placeholder="Để trống nếu không giảm"
                         className="w-full px-4 py-2.5 border-2 rounded-xl text-sm outline-none font-medium transition-all"
                         style={{ borderColor: '#EDE0EA' }}
                         onFocus={e => e.target.style.borderColor='#F8C8DC'}
                         onBlur={e  => e.target.style.borderColor='#EDE0EA'} />
                </div>
              </div>

              {/* Mô tả */}
              {[
                { key: 'description',  label: 'Mô tả sản phẩm',  placeholder: 'Mô tả ngắn về công dụng và đặc điểm sản phẩm...' },
                { key: 'ingredients',  label: 'Thành phần',       placeholder: 'Liệt kê các thành phần chính...' },
                { key: 'how_to_use',   label: 'Cách sử dụng',     placeholder: 'Hướng dẫn sử dụng từng bước...' },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">{label}</label>
                  <textarea value={form[key]} onChange={e => set(key, e.target.value)}
                            rows={3} placeholder={placeholder}
                            className="w-full px-4 py-2.5 border-2 rounded-xl text-sm outline-none font-medium
                                       transition-all resize-none"
                            style={{ borderColor: '#EDE0EA' }}
                            onFocus={e => e.target.style.borderColor='#F8C8DC'}
                            onBlur={e  => e.target.style.borderColor='#EDE0EA'} />
                </div>
              ))}

              {/* Nhãn */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2.5">Nhãn sản phẩm</label>
                <div className="flex gap-5">
                  {[
                    { key: 'is_new',        label: '✨ Hàng Mới',  color: '#059669' },
                    { key: 'is_bestseller', label: '🔥 Bán Chạy',  color: '#d97706' },
                    { key: 'is_sale',       label: '🏷️ Đang Sale', color: '#F8C8DC' },
                  ].map(({ key, label, color }) => (
                    <label key={key} className="flex items-center gap-2 cursor-pointer select-none">
                      <input type="checkbox" checked={form[key]} onChange={e => set(key, e.target.checked)}
                             className="w-4 h-4 rounded cursor-pointer accent-pink-500" />
                      <span className="text-sm font-semibold" style={{ color }}>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2 border-t border-gray-100">
                <button type="button" onClick={() => setShowModal(false)}
                        className="flex-1 py-3 rounded-full text-sm font-bold border-2 border-gray-200
                                   text-gray-600 hover:bg-gray-50 transition-all bg-white cursor-pointer">
                  Hủy
                </button>
                <button type="submit" disabled={saving || uploading}
                        className="flex-1 py-3 rounded-full text-sm font-bold text-white border-none cursor-pointer transition-all"
                        style={{ background: 'linear-gradient(135deg,#F8C8DC,#8B5CF6)', boxShadow: '0 4px 16px rgba(233,30,140,0.3)' }}>
                  {saving ? '⏳ Đang lưu...' : editId ? '💾 Lưu thay đổi' : '➕ Tạo sản phẩm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── Modal xác nhận xóa ── */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
             style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(4px)' }}>
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center"
               style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.3)' }}>
            <div className="text-5xl mb-4">🗑️</div>
            <h3 className="text-lg font-extrabold text-gray-800 mb-2">Xác nhận xóa?</h3>
            <p className="text-sm text-gray-500 font-medium mb-6">
              Sản phẩm sẽ bị xóa vĩnh viễn và không thể khôi phục.
            </p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)}
                      className="flex-1 py-2.5 rounded-full text-sm font-bold border-2 border-gray-200
                                 text-gray-600 hover:bg-gray-50 transition-all bg-white cursor-pointer">
                Hủy
              </button>
              <button onClick={handleDelete} disabled={deleting}
                      className="flex-1 py-2.5 rounded-full text-sm font-bold text-white border-none cursor-pointer transition-all bg-red-500 hover:bg-red-600">
                {deleting ? 'Đang xóa...' : '🗑️ Xóa'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
