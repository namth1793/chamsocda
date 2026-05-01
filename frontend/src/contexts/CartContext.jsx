import { createContext, useContext, useState, useEffect } from 'react';
import { fmt } from '../lib/api';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cart') || '{}'); }
    catch { return {}; }
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, qty = 1) {
    setCart(prev => {
      const id = String(product.id);
      const existing = prev[id];
      return {
        ...prev,
        [id]: {
          id:    product.id,
          name:  product.name,
          price: product.discount_price || product.price,
          image: product.image,
          qty:   Math.min((existing?.qty || 0) + qty, product.stock || 999),
        },
      };
    });
  }

  function updateQty(id, qty) {
    if (qty < 1) return removeFromCart(id);
    setCart(prev => ({ ...prev, [String(id)]: { ...prev[String(id)], qty } }));
  }

  function removeFromCart(id) {
    setCart(prev => { const n = { ...prev }; delete n[String(id)]; return n; });
  }

  function clearCart() { setCart({}); }

  const items       = Object.values(cart);
  const cartCount   = items.reduce((s, i) => s + i.qty, 0);
  const cartTotal   = items.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping    = cartTotal > 0 && cartTotal < 300000 ? 30000 : 0;
  const grandTotal  = cartTotal + shipping;

  return (
    <CartContext.Provider value={{ cart, items, cartCount, cartTotal, shipping, grandTotal, addToCart, updateQty, removeFromCart, clearCart, fmt }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
