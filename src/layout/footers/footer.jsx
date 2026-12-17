import Link from "next/link";
import { MessagingLink, TrackingPreferences } from "@/components/relief/Campaign";

export default function Footer() {
  return <footer className="zmi-shofy-footer"><div className="container">
    <div className="footer-cols">
      <div><Link href="/" aria-label="ZMI Relief Maps home"><img src="/assets/brand/ZMI_horizontal.svg" width="350" height="50" loading="lazy" alt="Zimbabwe Mining Intelligence" /></Link>
        <p>Raised printed geological maps of Zimbabwe.<br />A3 · Made to order</p></div>
      <div><h3>Explore</h3><Link href="/shop">Explore Maps</Link><Link href="/contact">How It’s Made</Link><Link href="/corporate">Corporate enquiries</Link></div>
      <div><h3>Orders</h3><Link href="/#ordering">Ordering and delivery</Link><Link href="/cart">Order Basket</Link><Link href="/checkout">Request your area</Link></div>
      <div><h3>Contact</h3><MessagingLink>WhatsApp ZMI</MessagingLink><a href="tel:+27660085136">+27 66 008 5136</a><Link href="/#questions">Frequently asked questions</Link></div>
    </div>
    <p className="footer-terms">ZMI confirms production, total cost and delivery before issuing a manual Linkwa payment link. Maps do not establish title, grade, resources or reserves and cannot replace fieldwork, assays or professional review.</p>
    <div className="footer-base"><span>© {new Date().getFullYear()} Zimbabwe Mining Intelligence</span>
      <Link href="/contact#provenance">Provenance</Link><Link href="/contact#limits">Technical limits</Link><TrackingPreferences />
    </div>
  </div></footer>;
}
