import Link from "next/link";
import { useCart } from "./CartContext";

export default function ReliefHeader() {
  const { quantity } = useCart();
  return <>
    <div className="zmi-announcement">RAISED PRINTED GEOLOGICAL MAPS · DETAIL YOU CAN SEE AND FEEL</div>
    <header className="zmi-header">
      <div className="zmi-header-top"><div className="zmi-header-wrap"><span>Raised printed geological maps of Zimbabwe</span><span>Printed by Zimbabwe Mining Intelligence</span></div></div>
      <div className="zmi-header-main"><div className="zmi-header-wrap zmi-header-row">
        <Link className="zmi-logo-link" href="/" aria-label="ZMI Relief Maps home"><img src="/assets/brand/ZMI_primary_stacked.svg" width="148" height="50" alt="Zimbabwe Mining Intelligence" /></Link>
        <nav className="zmi-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/shop">Relief maps</Link><Link href="/contact">How it is made</Link><Link href="/checkout">Order details</Link></nav>
        <div className="zmi-header-actions"><form className="zmi-search" action="/search" method="get"><label className="sr-only" htmlFor="catalogue-search">Search relief maps</label><input id="catalogue-search" name="q" placeholder="Search relief maps…" /><button type="submit" aria-label="Search relief maps">⌕</button></form><Link className="zmi-cart" href="/cart" aria-label={`Order request basket, ${quantity} items`}>Basket <span>{quantity}</span></Link><Link className="zmi-menu" href="/shop" aria-label="Browse relief maps">☰</Link></div>
      </div></div>
    </header>
  </>;
}
