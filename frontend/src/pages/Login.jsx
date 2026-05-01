import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();
  const location   = useLocation();
  const from       = location.state?.from || '/';
  const [form, setForm]     = useState({ username: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.username || !form.password) { setError('Vui lòng điền đầy đủ thông tin'); return; }
    setError('');
    setLoading(true);
    try {
      await login(form.username, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-fade-up">
      <h1 className="text-xl font-extrabold text-gray-800 mb-6 pb-4 border-b-2 border-gray-100">
        Đăng Nhập
      </h1>

      <div className="max-w-sm mx-auto">
        <div className="bg-white rounded-3xl p-8 border border-gray-100"
             style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>

          <div className="text-center mb-7">
            <h2 className="text-xl font-extrabold text-gray-800 mb-1">Chào mừng trở lại!</h2>
            <p className="text-sm text-gray-400 font-medium">Đăng nhập để xem giỏ hàng và đơn hàng</p>
          </div>

          {error && <div className="alert-error mb-5">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tên tài khoản hoặc Email <span style={{ color: '#F8C8DC' }}>*</span>
              </label>
              <input type="text" value={form.username}
                     onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                     placeholder="Nhập tên tài khoản hoặc email"
                     className="form-input" autoFocus />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mật khẩu <span style={{ color: '#F8C8DC' }}>*</span>
              </label>
              <input type="password" value={form.password}
                     onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                     placeholder="Nhập mật khẩu của bạn"
                     className="form-input" />
            </div>

            <button type="submit" disabled={loading}
                    className="btn-primary w-full py-3 mt-2 text-base">
              {loading ? 'Đang đăng nhập...' : 'Đăng Nhập'}
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400 font-medium">
              Chưa có tài khoản?{' '}
              <Link to="/register" className="font-bold hover:underline" style={{ color: '#F8C8DC' }}>
                Đăng ký ngay →
              </Link>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-6 text-xs text-gray-400 font-medium">
          <span>Bảo mật SSL</span>
          <span>Dữ liệu an toàn</span>
        </div>
      </div>
    </div>
  );
}
