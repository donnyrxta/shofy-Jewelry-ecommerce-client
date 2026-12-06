import React from 'react';
import Link from 'next/link';
import useSearchFormSubmit from '@/hooks/use-search-form-submit';
import { useCart } from '@/components/relief/CartContext';

const HeaderTwo = () => {
  const { setSearchText, handleSubmit, searchText } = useSearchFormSubmit();
  const { quantity } = useCart();
  return <>
    <div className="tp-header-area zmi-shofy-header">
      <div className="tp-header-top-2 d-none d-md-block zmi-shofy-top"><div className="container"><div className="row"><div className="col-md-6">3D geological relief maps of Zimbabwe</div><div className="col-md-6 text-md-end">Printed to order by Zimbabwe Mining Intelligence</div></div></div></div>
      <div id="header-sticky" className="tp-header-bottom-2 tp-header-sticky"><div className="container"><div className="row align-items-center">
        <div className="col-xl-2 col-lg-3 col-md-4 col-7"><Link className="zmi-shofy-brand" href="/" aria-label="ZMI Relief Maps home"><img src="/assets/brand/ZMI_tagline_lockup.svg" width="210" height="50" alt="Zimbabwe Mining Intelligence — Know the ground" /></Link></div>
        <div className="col-xl-5 d-none d-xl-block"><nav className="zmi-shofy-nav" aria-label="Main navigation"><Link href="/">Home</Link><Link href="/shop">Relief Maps</Link><Link href="/contact">How it is made</Link><Link href="/checkout">Order details</Link></nav></div>
        <div className="col-xl-5 col-lg-9 col-md-8 col-5"><div className="zmi-shofy-actions"><form className="zmi-shofy-search" action="/search" method="get"><label className="sr-only" htmlFor="shofy-search">Search relief maps</label><input id="shofy-search" name="q" placeholder="Search relief maps…" /><button aria-label="Search relief maps" type="submit">⌕</button></form><Link className="zmi-shofy-cart" href="/cart" aria-label={`Order request basket, ${quantity} items`}>Basket <b>{quantity}</b></Link><Link className="zmi-shofy-mobile" href="/shop" aria-label="Browse relief maps">☰</Link></div></div>
      </div></div></div>
    </div>
  </>;
};

export default HeaderTwo;
