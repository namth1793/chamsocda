import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../lib/api';

export default function LeftMenu() {
  const [categories, setCategories] = useState([]);
  const [searchParams]              = useSearchParams();
  const location                    = useLocation();

  useEffect(() => {
    api.get('/categories').then(setCategories).catch(() => {});
  }, []);

  const activeCat    = searchParams.get('category');
  const activeFilter = searchParams.get('filter');
  const activePrice  = searchParams.get('price');

  const Section = ({ title, children }) => (
    <div className="bg-white rounded-2xl p-4 mb-3.5 border border-gray-100"
         style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
      <h3 className="text-[11px] font-extrabold uppercase tracking-widest mb-3 pb-2.5 border-b border-gray-100"
          style={{ color: '#E91E8C' }}>
        {title}
      </h3>
      <ul className="space-y-0.5">{children}</ul>
    </div>
  );

  const Item = ({ to, active, children }) => (
    <li>
      <Link to={to} className={`left-link ${active ? 'active' : ''}`}>
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 transition-all ${
          active ? 'scale-125' : 'bg-gray-200'
        }`}
              style={active ? { backgroundColor: '#E91E8C' } : {}}></span>
        <span className="truncate">{children}</span>
      </Link>
    </li>
  );

  return (
    <aside className="w-52 flex-shrink-0 hidden lg:block">

      <Section title="Danh Mục">
        <Item to="/products" active={location.pathname === '/products' && !activeCat && !activeFilter}>
          Tất cả sản phẩm
        </Item>
        {categories.map(c => (
          <Item key={c.id} to={`/products?category=${c.id}`} active={activeCat === String(c.id)}>
            {c.name}
          </Item>
        ))}
      </Section>

      <Section title="Lọc Nhanh">
        <Item to="/products?filter=new"        active={activeFilter === 'new'}>Hàng Mới</Item>
        <Item to="/products?filter=bestseller" active={activeFilter === 'bestseller'}>Bán Chạy</Item>
        <Item to="/products?filter=sale"       active={activeFilter === 'sale'}>Đang Sale</Item>
      </Section>

      <Section title="Khoảng Giá">
        <Item to="/products?price=under200" active={activePrice === 'under200'}>Dưới 200.000đ</Item>
        <Item to="/products?price=200-500"  active={activePrice === '200-500'}>200k – 500k</Item>
        <Item to="/products?price=above500" active={activePrice === 'above500'}>Trên 500.000đ</Item>
      </Section>

      <Section title="Hỗ Trợ">
        <Item to="/contact" active={location.pathname === '/contact'}>Liên Hệ</Item>
        <Item to="/cart"    active={location.pathname === '/cart'}>Giỏ Hàng</Item>
      </Section>

      <div className="rounded-2xl p-4 text-center text-xs text-gray-500 leading-relaxed border border-pink-100"
           style={{ background: 'linear-gradient(135deg,#FFF0F7,#F0FDF4)' }}>
        <p className="font-semibold text-gray-600 mb-1">Miễn phí ship</p>
        <p className="text-gray-400 mb-3">cho đơn từ 300.000đ</p>
        <p className="font-semibold text-gray-600 mb-1">Đổi trả 7 ngày</p>
        <p className="text-gray-400">nếu có lỗi sản phẩm</p>
      </div>
    </aside>
  );
}
