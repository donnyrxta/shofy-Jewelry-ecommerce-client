import Link from "next/link";
import { useSelector } from "react-redux";
import useCartInfo from "@/hooks/use-cart-info";

export default function ReliefHeader() {
  const { quantity } = useCartInfo();
  const { cart_products = [] } = useSelector((state) => state.cart);
  return (
    <>
      <div className="zmi-announcement">HAND-FINISHED RELIEF MAPS · PRINTED TO ORDER IN ZIMBABWE</div>
      <header className="tp-header-area tp-header-style-2 tp-header-height zmi-header">
        <div className="tp-header-bottom-2 tp-header-sticky">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-2 col-lg-3 col-md-4 col-6">
                <Link className="zmi-logo" href="/" aria-label="01GOLD home">01G<span>®</span></Link>
              </div>
              <div className="col-xl-5 d-none d-xl-block">
                <nav className="zmi-nav" aria-label="Main navigation">
                  <Link href="/">Home</Link>
                  <Link href="/shop">Relief maps</Link>
                  <Link href="/contact">How it is made</Link>
                  <Link href="/checkout">Order details</Link>
                </nav>
              </div>
              <div className="col-xl-5 col-lg-9 col-md-8 col-6">
                <div className="zmi-header-actions">
                  <form className="zmi-search" action="/search" method="get">
                    <label className="sr-only" htmlFor="catalogue-search">Search relief maps</label>
                    <input id="catalogue-search" name="q" placeholder="Search relief maps" />
                    <button type="submit" aria-label="Search">⌕</button>
                  </form>
                  <Link className="zmi-cart" href="/cart" aria-label={`Order request basket, ${quantity} items`}>
                    Basket <span>{quantity || cart_products.length}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
