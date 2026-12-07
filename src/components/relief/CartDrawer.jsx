import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "./CartContext";

export default function CartDrawer() {
  const { items, isCartOpen, closeCart, remove, update, subtotal } = useCart();
  const closeButton = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!isCartOpen) return undefined;
    previousFocus.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event) => { if (event.key === "Escape") closeCart(); };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      previousFocus.current?.focus();
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;
  return <div className="zmi-cart-layer">
    <button className="zmi-cart-backdrop" type="button" aria-label="Close order basket" onClick={closeCart} />
    <aside className="zmi-cart-drawer" data-cart-drawer role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
      <div className="zmi-cart-drawer-head"><div><p className="zmi-eyebrow">Order request</p><h2 id="cart-drawer-title">Your map basket</h2></div><button ref={closeButton} data-cart-close className="zmi-icon-button" type="button" aria-label="Close basket" onClick={closeCart}>×</button></div>
      {items.length === 0 ? <div className="zmi-cart-empty"><p>Your basket is empty.</p><Link className="zmi-button zmi-button-primary" href="/shop" onClick={closeCart}>Choose a relief map</Link></div> : <>
        <div className="zmi-cart-drawer-items">{items.map((item) => <article className="zmi-drawer-item" key={item._id}>
          <img src={item.img} alt="" />
          <div><h3>{item.displayTitle || item.title}</h3><p>{item.selectedFormatName || "The Section"} · {item.bulletinId} · A3</p><label>Quantity <select aria-label={`Quantity for ${item.title}`} value={item.orderQuantity} onChange={(event) => update(item._id, Number(event.target.value))}>{Array.from({ length: 10 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}</select></label><button className="zmi-text-button" type="button" onClick={() => remove(item._id)}>Remove</button></div>
          <strong>{Number.isFinite(item.priceUsd) ? `US$${item.priceUsd * item.orderQuantity}` : "Price to confirm"}</strong>
        </article>)}</div>
        <div className="zmi-cart-drawer-foot"><div className="zmi-drawer-subtotal"><span>Priced items subtotal</span><strong>US${subtotal.toLocaleString()}</strong></div><p>This is an order request. Final details are confirmed before a manual Linkwa payment link is sent.</p><Link className="zmi-button zmi-button-primary" href="/checkout" onClick={closeCart}>Continue to order details</Link><Link className="zmi-text-link" href="/cart" onClick={closeCart}>View full basket</Link></div>
      </>}
    </aside>
  </div>;
}
