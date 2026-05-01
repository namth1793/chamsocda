import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Navbar        from './components/Navbar';
import LeftMenu      from './components/LeftMenu';
import Footer        from './components/Footer';
import Chatbot       from './components/Chatbot';
import Home          from './pages/Home';
import Products      from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Register      from './pages/Register';
import Login         from './pages/Login';
import Cart          from './pages/Cart';
import Contact       from './pages/Contact';
import AdminLogin    from './pages/admin/AdminLogin';
import AdminProducts from './pages/admin/AdminProducts';

function AppLayout() {
  const location  = useLocation();
  const isAdmin   = location.pathname.startsWith('/admin');
  const noSidebar = ['/login', '/register'].includes(location.pathname);

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin"       element={<AdminProducts />} />
      </Routes>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 max-w-screen-xl mx-auto w-full px-4 py-6 gap-6">
        {!noSidebar && <LeftMenu />}
        <main className="flex-1 min-w-0">
          <Routes>
            <Route path="/"             element={<Home />} />
            <Route path="/products"     element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/register"     element={<Register />} />
            <Route path="/login"        element={<Login />} />
            <Route path="/cart"         element={<Cart />} />
            <Route path="/contact"      element={<Contact />} />
          </Routes>
        </main>
      </div>
      <Footer />
      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <AppLayout />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
