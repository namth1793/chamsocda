import { useState } from 'react';
import { api } from '../lib/api';

const CONTACT_INFO = [
  { title: 'Địa chỉ',     value: '123 Nguyễn Trãi, Q.1, TP.HCM' },
  { title: 'Hotline',     value: '0123 456 789' },
  { title: 'Email',       value: 'contact@skincarevn.vn' },
  { title: 'Giờ mở cửa', value: '9:00 – 21:00, Thứ 2 – Chủ Nhật' },
  { title: 'Vận chuyển', value: 'Toàn quốc, miễn phí đơn ≥ 300k' },
];

export default function Contact() {
  const [form, setForm]       = useState({ fullname: '', email: '', message: '' });
  const [errors, setErrors]   = useState({});
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  function validate() {
    const e = {};
    if (!form.fullname.trim()) e.fullname = 'Vui lòng nhập họ tên';
    if (!form.email.trim())    e.email    = 'Vui lòng nhập email';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Email không đúng định dạng';
    if (!form.message.trim())  e.message  = 'Vui lòng nhập nội dung';
    else if (form.message.length < 10) e.message = 'Nội dung quá ngắn (tối thiểu 10 ký tự)';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setErrors({});
    setLoading(true);
    try {
      const res = await api.post('/contacts', form);
      setSuccess(res.message);
      setForm({ fullname: '', email: '', message: '' });
    } catch (err) {
      setErrors({ server: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-fade-up">
      <h1 className="text-xl font-extrabold text-gray-800 mb-6 pb-4 border-b-2 border-gray-100">
        Liên Hệ Với Chúng Tôi
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-6">

        {/* Contact info */}
        <div className="rounded-3xl p-7 text-white relative overflow-hidden"
             style={{ background: 'linear-gradient(145deg,#F8C8DC 0%,#F0A8C8 50%,#8B5CF6 100%)' }}>
          <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/8" />
          <div className="absolute -right-4 -bottom-8 w-24 h-24 rounded-full bg-white/6" />

          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-white/20 mb-4" />
            <h3 className="text-xl font-extrabold mb-1">Liên Hệ Ngay</h3>
            <p className="text-white/75 text-sm mb-7 font-medium">
              Đội ngũ tư vấn viên luôn sẵn sàng hỗ trợ bạn 24/7
            </p>

            <div className="space-y-4">
              {CONTACT_INFO.map(({ title, value }) => (
                <div key={title} className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex-shrink-0"
                       style={{ background: 'rgba(255,255,255,0.18)' }} />
                  <div>
                    <p className="text-white/60 text-xs font-semibold uppercase tracking-wide">{title}</p>
                    <p className="text-white text-sm font-semibold mt-0.5">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7 p-4 rounded-2xl border border-white/20 bg-white/10">
              <p className="text-sm font-medium">
                Chat với <strong className="text-yellow-200">SkinBot AI</strong> — góc phải màn hình để được tư vấn da tức thì!
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl p-8 border border-gray-100"
             style={{ boxShadow: '0 8px 40px rgba(0,0,0,0.07)' }}>
          <h3 className="text-lg font-extrabold text-gray-800 mb-1">Gửi Tin Nhắn</h3>
          <p className="text-sm text-gray-400 font-medium mb-6">Chúng tôi phản hồi trong vòng 24 giờ làm việc</p>

          {success && <div className="alert-success mb-5">{success}</div>}
          {errors.server && <div className="alert-error mb-5">{errors.server}</div>}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Họ và tên <span style={{ color: '#F8C8DC' }}>*</span>
              </label>
              <input type="text" value={form.fullname} onChange={e => set('fullname', e.target.value)}
                     placeholder="Nguyễn Văn A"
                     className={`form-input ${errors.fullname ? 'error' : ''}`} />
              {errors.fullname && <p className="text-rose-500 text-xs mt-1.5 font-medium">{errors.fullname}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email <span style={{ color: '#F8C8DC' }}>*</span>
              </label>
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)}
                     placeholder="email@example.com"
                     className={`form-input ${errors.email ? 'error' : ''}`} />
              {errors.email && <p className="text-rose-500 text-xs mt-1.5 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nội dung <span style={{ color: '#F8C8DC' }}>*</span>
              </label>
              <textarea value={form.message} onChange={e => set('message', e.target.value)}
                        rows={5} placeholder="Bạn cần hỗ trợ về sản phẩm, đơn hàng, hay muốn được tư vấn loại da?"
                        className={`form-input resize-none ${errors.message ? 'error' : ''}`} />
              {errors.message && <p className="text-rose-500 text-xs mt-1.5 font-medium">{errors.message}</p>}
            </div>

            <button type="submit" disabled={loading}
                    className="btn-primary w-full py-3 text-base">
              {loading ? 'Đang gửi...' : 'Gửi Tin Nhắn'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
