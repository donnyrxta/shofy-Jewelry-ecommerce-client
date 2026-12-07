import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useCart } from "@/components/relief/CartContext";

const links = [
  ["/", "Home"],
  ["/shop", "Relief maps"],
  ["/contact", "How it is made"],
  ["/checkout", "Order details"],
];

export default function HeaderTwo() {
  const { quantity, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const close = () => setMenuOpen(false);
    router.events.on("routeChangeStart", close);
    return () => router.events.off("routeChangeStart", close);
  }, [router.events]);

  useEffect(() => {
    const onKeyDown = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return <>
    <a className="zmi-skip-link" href="#main-content">Skip to content</a>
    <div className="tp-header-area zmi-shofy-header">
      <div className="tp-header-top-2 d-none d-md-block zmi-shofy-top"><div className="container"><div className="row"><div className="col-md-7">Hand-finished relief maps · Printed to order in Zimbabwe</div><div className="col-md-5 text-md-end">3D geological relief maps of Zimbabwe</div></div></div></div>
      <div id="header-sticky" className="tp-header-bottom-2 tp-header-sticky"><div className="container"><div className="row align-items-center flex-nowrap">
        <div className="col-xl-2 col-lg-3 col-md-4 col-5"><Link className="zmi-shofy-brand" href="/" aria-label="ZMI Relief Maps home"><img src="/assets/brand/ZMI_primary_stacked.svg" width="156" height="52" alt="Zimbabwe Mining Intelligence" /></Link></div>
        <div className="col-xl-5 d-none d-xl-block"><nav className="zmi-shofy-nav" aria-label="Main navigation">{links.map(([href, label]) => <Link key={href} href={href} aria-current={router.pathname === href ? "page" : undefined}>{label}</Link>)}</nav></div>
        <div className="col-xl-5 col-lg-9 col-md-8 col-7"><div className="zmi-shofy-actions">
          <form className="zmi-shofy-search" action="/search" method="get"><label className="sr-only" htmlFor="shofy-search">Search relief maps</label><input id="shofy-search" name="q" placeholder="Search relief maps…" /><button aria-label="Search relief maps" type="submit"><span aria-hidden="true">⌕</span></button></form>
          <button className="zmi-shofy-cart" data-cart-trigger type="button" onClick={openCart} aria-label={`Open order request basket, ${quantity} items`}>Basket <b>{quantity}</b></button>
          <button className="zmi-shofy-mobile" data-menu-toggle type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} aria-controls="zmi-mobile-navigation" onClick={() => setMenuOpen((open) => !open)}><span aria-hidden="true">{menuOpen ? "×" : "☰"}</span></button>
        </div></div>
      </div></div></div>
      {menuOpen ? (
        <nav id="zmi-mobile-navigation" data-mobile-menu className="zmi-mobile-menu" aria-label="Mobile navigation">
          <div className="container">
            <form className="zmi-mobile-search" action="/search" method="get">
              <label htmlFor="zmi-mobile-search-input">Search the catalogue</label>
              <div><input id="zmi-mobile-search-input" name="q" placeholder="Area, province or map" /><button className="zmi-button zmi-button-primary" type="submit">Search maps</button></div>
            </form>
            {links.map(([href, label]) => <Link key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<span aria-hidden="true">↗</span></Link>)}
            <a className="zmi-mobile-whatsapp" href="https://wa.me/27660085136">WhatsApp Zimbabwe Mining Intelligence</a>
          </div>
        </nav>
      ) : null}
    </div>
  </>;
}
