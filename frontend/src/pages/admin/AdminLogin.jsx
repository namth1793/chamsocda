import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5013/api';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm]     = useState({ username: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.username || !form.password) { setError('Vui lòng nhập đầy đủ thông tin'); return; }
    setError('');
    setLoading(true);
    try {
      const res  = await fetch(`${BASE}/admin/login`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem('admin_token', data.token);
      localStorage.setItem('admin_user',  JSON.stringify(data.user));
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4"
         style={{ background: 'linear-gradient(135deg,#1a1a2e 0%,#2d1b3d 100%)' }}>
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
               style={{ background: 'linear-gradient(135deg,#F8C8DC,#8B5CF6)' }}>
            🌸
          </div>
          <h1 className="text-white text-2xl font-extrabold">SkincareVN Admin</h1>
          <p className="text-gray-400 text-sm mt-1 font-medium">Đăng nhập quản trị viên</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl p-8" style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}>
          {error && (
            <div className="bg-rose-50 text-rose-700 border-l-4 border-rose-400 px-4 py-3 rounded-xl text-sm font-medium mb-5">
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tên đăng nhập
              </label>
              <input type="text" value={form.username}
                     onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                     placeholder="admin"
                     autoFocus
                     className="w-full px-4 py-3 border-2 rounded-xl text-sm outline-none font-medium transition-all"
                     style={{ borderColor: '#EDE0EA' }}
                     onFocus={e => e.target.style.borderColor='#F8C8DC'}
                     onBlur={e  => e.target.style.borderColor='#EDE0EA'} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mật khẩu
              </label>
              <input type="password" value={form.password}
                     onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                     placeholder="••••••••"
                     className="w-full px-4 py-3 border-2 rounded-xl text-sm outline-none font-medium transition-all"
                     style={{ borderColor: '#EDE0EA' }}
                     onFocus={e => e.target.style.borderColor='#F8C8DC'}
                     onBlur={e  => e.target.style.borderColor='#EDE0EA'} />
            </div>

            <button type="submit" disabled={loading}
                    className="w-full py-3 rounded-full font-bold text-sm text-white border-none cursor-pointer transition-all mt-2"
                    style={{ background: 'linear-gradient(135deg,#F8C8DC,#8B5CF6)', boxShadow: '0 4px 18px rgba(233,30,140,0.3)' }}
                    onMouseOver={e => !loading && (e.target.style.transform='translateY(-1px)')}
                    onMouseOut={e  => (e.target.style.transform='')}>
              {loading ? '⏳ Đang đăng nhập...' : '🔐 Đăng Nhập Admin'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-5 font-medium">
            Demo: <strong>admin</strong> / <strong>admin123</strong>
          </p>

          <div className="mt-4 pt-4 border-t border-gray-100 text-center">
            <a href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-pink-500 font-medium transition-colors" style={{ textDecoration: 'none' }}>
              ← Quay về trang chủ
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
