import Link from "next/link";
import Image from "next/image";
import { ZMI_HERO_MEDIA } from "@/data/catalog/media";

export default function ReliefHero({ product }) {
  return <section className="zmi-hero" data-enter>
    <div className="container"><div className="zmi-hero-grid">
      <div className="zmi-hero-copy">
        <p className="zmi-eyebrow">Kwekwe Gold Belt · B20</p>
        <h1><span>Goldcountry,</span><span>raised.</span></h1>
        <p className="zmi-lede">The Kwekwe greenstone belt as a hand-finished relief you can read with your eyes and your fingertips.</p>
        <div className="zmi-hero-price"><span>From</span> US$400 <small>A3 · Printed to order</small></div>
        <div className="zmi-actions"><Link className="zmi-button zmi-button-primary" href={`/product-details/${product._id}`}>View the relief <span aria-hidden="true">↗</span></Link><Link className="zmi-button zmi-button-secondary" href="/contact">How it is made</Link></div>
        <p className="zmi-trust">Printed by Zimbabwe Mining Intelligence</p>
        <p className="zmi-source-note">Illustrative product mockup · B20 Kwekwe</p>
      </div>
      <Link className="zmi-hero-object" href={`/product-details/${product._id}`} aria-label="Inspect the Kwekwe Gold Belt relief mockup">
        <Image src={ZMI_HERO_MEDIA} alt="ZMI raised-relief geological map product hero" width={1120} height={1400} priority sizes="(max-width: 991px) 100vw, 52vw" />
        <span className="zmi-image-corner">B20 / KWEKWE</span><span className="zmi-hero-overlay"><strong>Kwekwe Gold Belt</strong><small>Illustrative relief mockup · A3</small></span>
      </Link>
    </div></div>
  </section>;
}
