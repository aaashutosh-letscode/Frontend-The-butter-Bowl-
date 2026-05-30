import { createContext, useContext, useState, useMemo, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState({});

  const addItem = useCallback((dish) => {
    setItems((prev) => ({
      ...prev,
      [dish.id]: {
        dish,
        qty: (prev[dish.id]?.qty ?? 0) + 1,
      },
    }));
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => {
      const next = { ...prev };
      if (!next[id]) return prev;
      if (next[id].qty <= 1) {
        delete next[id];
      } else {
        next[id] = { ...next[id], qty: next[id].qty - 1 };
      }
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setItems({}), []);

  const cartList = useMemo(
    () => Object.values(items),
    [items]
  );

  const total = useMemo(
    () => cartList.reduce((sum, { dish, qty }) => sum + dish.price * qty, 0),
    [cartList]
  );

  const itemCount = useMemo(
    () => cartList.reduce((sum, { qty }) => sum + qty, 0),
    [cartList]
  );

  const value = useMemo(
    () => ({
      items,
      cartList,
      total,
      itemCount,
      addItem,
      removeItem,
      clearCart,
    }),
    [items, cartList, total, itemCount, addItem, removeItem, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
