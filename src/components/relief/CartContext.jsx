import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const KEY = "01gold_order_request_cart";

function readCart() {
  if (typeof window === "undefined") return [];
  try {
    const value = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);
  useEffect(() => window.localStorage.setItem(KEY, JSON.stringify(items)), [items]);

  const value = useMemo(() => {
    const add = (product) => setItems((current) => {
      const existing = current.find((item) => item._id === product._id);
      if (existing) return current.map((item) => item._id === product._id ? { ...item, orderQuantity: Math.min(10, item.orderQuantity + 1) } : item);
      return [...current, { ...product, orderQuantity: 1 }];
    });
    const remove = (id) => setItems((current) => current.filter((item) => item._id !== id));
    const update = (id, quantity) => setItems((current) => current.map((item) => item._id === id ? { ...item, orderQuantity: Math.max(1, Math.min(10, quantity)) } : item));
    const clear = () => setItems([]);
    const quantity = items.reduce((sum, item) => sum + item.orderQuantity, 0);
    const pricedItems = items.filter((item) => Number.isFinite(item.priceUsd));
    const subtotal = pricedItems.reduce((sum, item) => sum + item.priceUsd * item.orderQuantity, 0);
    return { items, add, remove, update, clear, quantity, subtotal, pricedItems };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
