'use client';

import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  const addToCart = useCallback((product) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id, amount) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + amount;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  }, []);

  const applyPromoCode = useCallback((code) => {
    if (code.trim().toUpperCase() === 'CRUNCH20') {
      setPromoCode('CRUNCH20');
      setDiscountPercent(0.2);
      return true;
    }
    setPromoCode('');
    setDiscountPercent(0);
    return false;
  }, []);

  const removePromo = useCallback(() => {
    setPromoCode('');
    setDiscountPercent(0);
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setPromoCode('');
    setDiscountPercent(0);
  }, []);

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        applyPromoCode,
        removePromo,
        clearCart,
        promoCode,
        discountPercent,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}