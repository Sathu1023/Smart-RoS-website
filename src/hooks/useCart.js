// ============================================================
//  useCart — shared cart state hook
// ============================================================
import { useState, useCallback } from "react";

export function useCart() {
  const [cart, setCart] = useState({});   // { itemId: quantity }

  const addItem = useCallback((item) => {
    setCart((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
  }, []);

  const removeItem = useCallback((itemId) => {
    setCart((prev) => {
      const next = { ...prev };
      if (next[itemId] > 1) next[itemId]--;
      else delete next[itemId];
      return next;
    });
  }, []);

  const deleteItem = useCallback((itemId) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  }, []);

  const totalItems = Object.values(cart).reduce((s, q) => s + q, 0);
  const totalPrice = 0; // resolved against MENU in component

  return { cart, addItem, removeItem, deleteItem, totalItems, totalPrice };
}
