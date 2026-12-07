import React from "react";
import Link from "next/link";

export default function Footer() {
  return <footer className="tp-footer-area zmi-shofy-footer"><div className="container">
    <div className="zmi-footer-intro"><div><img className="zmi-footer-mark" src="/assets/brand/ZMI_horizontal.svg" width="420" height="60" alt="Zimbabwe Mining Intelligence. Know the ground." /><p className="zmi-footer-lede">ZMI Relief Maps — 3D geological relief maps of Zimbabwe. Source-backed map sheets, prepared as made-to-order raised reliefs.</p></div><Link className="zmi-button zmi-button-secondary" href="/checkout">Request your area</Link></div>
    <div className="row zmi-footer-links"><div className="col-lg-4 col-md-4 mb-40"><h3>Explore</h3><Link href="/shop">Relief maps</Link><Link href="/contact">How it is made</Link><Link href="/checkout">Order details</Link></div><div className="col-lg-4 col-md-4 mb-40"><h3>Trust</h3><Link href="/contact#provenance">Source & provenance</Link><Link href="/contact#limits">Technical limits</Link><Link href="/contact#questions">Questions</Link></div><div className="col-lg-4 col-md-4 mb-40"><h3>Talk to us</h3><a href="https://wa.me/27660085136">WhatsApp the shop</a><a href="tel:+27660085136">Call Zimbabwe Mining Intelligence</a><span>Manual Linkwa payment after confirmation.</span></div></div>
    <p className="zmi-footer-disclaimer">This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.</p>
    <div className="zmi-footer-bottom"><span>© {new Date().getFullYear()} Zimbabwe Mining Intelligence</span><span>ZMI Relief Maps · A3 · Printed to order</span></div>
  </div></footer>;
}
