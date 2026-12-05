import Link from "next/link";

export default function ReliefFooter() {
  return (
    <footer className="zmi-footer">
      <div className="container">
        <div className="zmi-footer-grid">
          <div>
            <Link className="zmi-logo" href="/">01G<span>®</span></Link>
            <p>GOLDCOUNTRY, RAISED. Physical relief maps printed to order by Zimbabwe Mining Intelligence.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/shop">Relief maps</Link>
            <Link href="/contact">How it is made</Link>
            <Link href="/checkout">Order details</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <a href="https://wa.me/27660085136">WhatsApp the shop</a>
            <Link href="/contact">Questions and custom areas</Link>
          </div>
        </div>
        <p className="zmi-disclaimer">This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.</p>
        <div className="zmi-footer-bottom">© {new Date().getFullYear()} Zimbabwe Mining Intelligence · THE GROUND, RAISED.</div>
      </div>
    </footer>
  );
}
