import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const CartContext = createContext(null);
const KEY = 'cart';

const read = () => {
  try {
    const items = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
};

const write = (items) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    /* storage full or blocked: the cart lives for this page only */
  }
  window.dispatchEvent(new Event('cartUpdated'));
};

/**
 * One cart for everyone, kept in this browser. Product cards, the product
 * page, the cart page and the checkout all read and write the same list; the
 * API only sees it at checkout, where it prices every line itself.
 */
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(read);

  useEffect(() => {
    const sync = () => setCart(read());
    window.addEventListener('cartUpdated', sync);
    window.addEventListener('storage', sync); // other tabs
    return () => {
      window.removeEventListener('cartUpdated', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const addToCart = useCallback(async (product, quantity = 1, options = {}) => {
    const productId = product._id || product.id;
    const color = options.color || product.colors?.[0] || null;
    const items = read();
    const existing = items.find((i) => i.productId === productId && (i.color || null) === color);
    if (existing) existing.quantity = Math.min(existing.quantity + quantity, 20);
    else
      items.push({
        productId,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.images?.[0] || product.image || '',
        quantity,
        color,
      });
    write(items);
  }, []);

  const updateQuantity = useCallback(async (index, quantity) => {
    if (quantity < 1) return;
    const items = read();
    if (!items[index]) return;
    items[index].quantity = Math.min(quantity, 20);
    write(items);
  }, []);

  const removeFromCart = useCallback(async (index) => {
    write(read().filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(async () => {
    write([]);
  }, []);

  const getCartTotal = useCallback(() => cart.reduce((t, i) => t + i.price * i.quantity, 0), [cart]);
  const getCartCount = useCallback(() => cart.reduce((n, i) => n + i.quantity, 0), [cart]);
  const isInCart = useCallback((id) => cart.some((i) => i.productId === id), [cart]);

  const value = {
    cart,
    loading: false,
    error: null,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    getCartTotal,
    getCartCount,
    isInCart,
    refreshCart: () => setCart(read()),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export default CartContext;
