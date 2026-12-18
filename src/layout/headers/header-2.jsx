import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "@/components/relief/CartContext";
import Mark from "@/components/relief/Mark";
import ReliefSearch from "@/components/relief/ReliefSearch";

const links = [["/shop", "Explore Maps"], ["/contact", "How It’s Made"], ["/corporate", "Corporate"]];

export default function HeaderTwo() {
  const { quantity, openCart } = useCart();
  const [panel, setPanel] = useState("");
  const trigger = useRef(null);
  const root = useRef(null);
  const { pathname, events } = useRouter();
  const close = () => setPanel("");
  const toggle = (name, event) => {
    trigger.current = event.currentTarget;
    setPanel(panel === name ? "" : name);
  };

  useEffect(() => {
    if (!panel) return;
    const escape = event => {
      if (event.key === "Escape") { close(); trigger.current?.focus(); }
    };
    const outside = event => { if (!root.current?.contains(event.target)) close(); };
    if (panel === "search") document.getElementById("header-query")?.focus();
    events.on("routeChangeStart", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      events.off("routeChangeStart", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [events, panel]);

  const nav = links.map(([href, label]) =>
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>{label}</Link>
  );
  return <>
    <a className="zmi-skip-link" href="#main-content">Skip to content</a>
    <header className="zmi-shofy-header" ref={root}>
      <div className="container nav-line">
        <Link className="zmi-shofy-brand" href="/" aria-label="ZMI Relief Maps home" onClick={close}>
          <img src="/assets/brand/ZMI_primary_stacked.svg" width="146" height="49" alt="Zimbabwe Mining Intelligence" />
        </Link>
        <nav className="zmi-shofy-nav" aria-label="Main navigation">{nav}</nav>
        <div className="zmi-shofy-actions">
          <button type="button" onClick={e => toggle("search", e)} aria-controls="header-search" aria-expanded={panel === "search"} aria-label="Search">
            <Mark name={panel === "search" ? "close" : "search"} />
          </button>
          <button type="button" data-cart-trigger onClick={() => { close(); openCart(); }} aria-label={`Order Basket, ${quantity} items`}>
            <Mark name="basket" /><span>Order Basket</span>{quantity > 0 && <b>{quantity}</b>}
          </button>
          <Link href="/shop" className="zmi-button zmi-button-primary">Find Your Map</Link>
          <button type="button" data-menu-toggle aria-label="Toggle navigation" aria-controls="mobile-navigation" aria-expanded={panel === "menu"} onClick={e => toggle("menu", e)}>
            <Mark name={panel === "menu" ? "close" : "menu"} />
          </button>
        </div>
      </div>
      <div id="header-search" className="nav-tray" hidden={panel !== "search"}>
        <div className="container"><ReliefSearch id="header-query" /></div>
      </div>
      <nav id="mobile-navigation" data-mobile-menu aria-label="Mobile navigation" hidden={panel !== "menu"} className="nav-tray">
        <div className="container">
          {nav}<Link href="/cart" onClick={close}>Order Basket ({quantity})</Link>
          <Link href="/checkout" onClick={close}>Request Your Area</Link>
          <Link href="/shop" className="zmi-button zmi-button-primary" onClick={close}>Find Your Map</Link>
        </div>
      </nav>
    </header>
  </>;
}
