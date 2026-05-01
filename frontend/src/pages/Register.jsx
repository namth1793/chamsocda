import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();
  const [form, setForm] = useState({
    fullname: '', username: '', email: '', phone: '', address: '', password: '', password2: ''
  });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  function validate() {
    const e = {};
    if (!form.fullname.trim())  e.fullname  = 'Vui lòng nhập họ tên';
    if (!form.username.trim())  e.username  = 'Vui lòng nhập tên tài khoản';
    else if (!/^[a-zA-Z0-9_]{4,}$/.test(form.username)) e.username = 'Tối thiểu 4 ký tự, chỉ dùng chữ/số/_';
    if (!form.email.trim())     e.email     = 'Vui lòng nhập email';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email không đúng định dạng';
    if (form.phone && !/^[0-9]{9,11}$/.test(form.phone)) e.phone = 'Số điện thoại không hợp lệ';
    if (!form.password)         e.password  = 'Vui lòng nhập mật khẩu';
    else if (form.password.length < 6) e.password = 'Mật khẩu tối thiểu 6 ký tự';
    if (form.password !== form.password2) e.password2 = 'Mật khẩu nhập lại không khớp';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setErrors({});
    setLoading(true);
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setErrors({ server: err.message });
    } finally {
      setLoading(false);
    }
  }

  const Field = ({ name, label, type = 'text', placeholder, required }) => (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-2">
        {label} {required && <span style={{ color: '#F8C8DC' }}>*</span>}
      </label>
      <input type={type} value={form[name]} onChange={e => set(name, e.target.value)}
             placeholder={placeholder}
             className={`form-input ${errors[name] ? 'error' : ''}`} />
      {errors[name] && (
        <p className="text-rose-500 text-xs mt-1.5 font-medium">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <div className="animate-fade-up">
      <h1 className="text-xl font-extrabold text-gray-800 mb-6 pb-4 border-b-2 border-gray-100">
        Đăng Ký Tài Khoản
      </h1>

      <div className="max-w-lg mx-auto">
        <div className="bg-white rounded-3xl p-8 border border-gray-100"
             style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.08)' }}>

          <div className="text-center mb-7">
            <h2 className="text-xl font-extrabold text-gray-800 mb-1">Tạo tài khoản mới</h2>
            <p className="text-sm text-gray-400 font-medium">Đăng ký để mua hàng và theo dõi đơn hàng dễ dàng hơn</p>
          </div>

          {errors.server && <div className="alert-error mb-5">{errors.server}</div>}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="grid grid-cols-2 gap-4">
              <Field name="fullname" label="Họ và tên"     placeholder="Nguyễn Văn A"   required />
              <Field name="username" label="Tên tài khoản" placeholder="nguyenvana"      required />
            </div>
            <Field name="email" label="Email" type="email" placeholder="email@example.com" required />
            <div className="grid grid-cols-2 gap-4">
              <Field name="phone"   label="Số điện thoại" placeholder="0901234567" />
              <Field name="address" label="Địa chỉ"       placeholder="Số nhà, đường..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field name="password"  label="Mật khẩu"          type="password" placeholder="Tối thiểu 6 ký tự" required />
              <Field name="password2" label="Nhập lại mật khẩu" type="password" placeholder="Nhập lại"           required />
            </div>

            <button type="submit" disabled={loading}
                    className="btn-primary w-full py-3 mt-2 text-base">
              {loading ? 'Đang xử lý...' : 'Tạo Tài Khoản'}
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-gray-100 text-center">
            <p className="text-sm text-gray-400 font-medium">
              Đã có tài khoản?{' '}
              <Link to="/login" className="font-bold hover:underline" style={{ color: '#F8C8DC' }}>
                Đăng nhập →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
