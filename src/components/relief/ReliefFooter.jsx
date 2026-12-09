import Link from "next/link";

export default function ReliefFooter() {
  return <footer className="zmi-shofy-footer">
    <div className="container"><div className="row">
      <div className="col-xl-5 col-lg-5 col-md-6 mb-40"><Link href="/" aria-label="ZMI Relief Maps home"><img className="zmi-footer-mark" src="/assets/brand/ZMI_horizontal.svg" width="520" height="74" alt="Zimbabwe Mining Intelligence. Know the ground." /></Link><p className="zmi-footer-lede">Raised printed geological maps of Zimbabwe, with source-linked detail you can see and feel. Made to order in A3 by Zimbabwe Mining Intelligence.</p></div>
      <div className="col-xl-2 col-lg-2 col-md-3 col-6 mb-40"><h3>Explore</h3><Link href="/shop">Relief maps</Link><Link href="/contact">How it is made</Link><Link href="/checkout">Order details</Link></div>
      <div className="col-xl-2 col-lg-2 col-md-3 col-6 mb-40"><h3>Trust</h3><Link href="/contact">Source & provenance</Link><Link href="/contact">Technical limits</Link><Link href="/contact">Questions</Link></div>
      <div className="col-xl-3 col-lg-3 col-md-6 mb-40"><h3>Talk to us</h3><a href="https://wa.me/27660085136">WhatsApp the shop</a><span>Manual Linkwa payment after confirmation.</span></div>
    </div><p className="zmi-footer-disclaimer">This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.</p><div className="zmi-footer-bottom">© {new Date().getFullYear()} Zimbabwe Mining Intelligence Desk · THE GROUND, RAISED.</div></div>
  </footer>;
}
