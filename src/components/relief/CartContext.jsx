import { restoreBasket } from "@/data/catalog/basket";
import { startingSubtotal } from "@/data/catalog/pricing";
import { track } from "@/data/catalog/tracking";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const KEY = "01gold_order_request_cart";

function readCart() {
  try {
    const value = JSON.parse(window.localStorage.getItem(KEY) || "[]");
    return restoreBasket(value);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [isCartOpen, setCartOpen] = useState(false);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  useEffect(() => {
    setItems(readCart());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(KEY, JSON.stringify(items.map(({ _id, orderQuantity }) => ({ _id, orderQuantity })))); } catch { /* Keep the in-memory basket available. */ }
  }, [items, ready]);

  const value = useMemo(() => {
    const add = (product) => {
      if (!items.some(item => item._id === product._id && item.orderQuantity >= 10)) track("AddToCart", product);
      setItems((current) => {
        const existing = current.find((item) => item._id === product._id);
        if (existing) return current.map((item) => item._id === product._id ? { ...item, orderQuantity: Math.min(10, item.orderQuantity + 1) } : item);
        return [...current, { ...product, orderQuantity: 1 }];
      });
      setCartOpen(true);
    };
    const remove = (id) => setItems((current) => current.filter((item) => item._id !== id));
    const update = (id, quantity) => setItems((current) => current.map((item) => item._id === id ? { ...item, orderQuantity: Math.max(1, Math.min(10, quantity)) } : item));
    const clear = () => setItems([]);
    const quantity = items.reduce((sum, item) => sum + item.orderQuantity, 0);
    const subtotal = startingSubtotal(items);
    return { items, add, remove, update, clear, quantity, subtotal, isCartOpen, openCart, closeCart };
  }, [items, isCartOpen, openCart, closeCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
