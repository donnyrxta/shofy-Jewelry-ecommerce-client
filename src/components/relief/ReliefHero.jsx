import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ZMI_HERO_MEDIA } from "@/data/catalog/media";

export default function ReliefHero({ product }) {
  const visualRef = useRef(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const move = (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
      visual.style.setProperty("--hero-x", x.toFixed(3));
      visual.style.setProperty("--hero-y", y.toFixed(3));
    };
    const reset = () => {
      visual.style.setProperty("--hero-x", "0");
      visual.style.setProperty("--hero-y", "0");
    };
    visual.addEventListener("pointermove", move);
    visual.addEventListener("pointerleave", reset);
    return () => {
      visual.removeEventListener("pointermove", move);
      visual.removeEventListener("pointerleave", reset);
    };
  }, []);

  return <section className="zmi-hero zmi-hero--editorial" data-enter>
    <div className="container"><div className="zmi-hero-grid">
      <div className="zmi-hero-copy">
        <p className="zmi-eyebrow">ZMI RELIEF MAPS / KWEKWE GOLD BELT</p>
        <h1><span>Zimbabwe’s ground,</span><span>raised.</span></h1>
        <p className="zmi-lede">A tactile A3 relief map of the Kwekwe greenstone belt, made to order for the desk, the boardroom, or the person who knows the ground.</p>
        <div className="zmi-hero-price"><span>From</span> US$400 <small>A3 · Printed to order · Delivery confirmed separately</small></div>
        <div className="zmi-actions"><Link className="zmi-button zmi-button-primary" href={`/products/${product.slug}`}>View the Kwekwe relief <span aria-hidden="true">↗</span></Link><Link className="zmi-button zmi-button-secondary" href="/shop">Browse map areas</Link></div>
        <div className="zmi-hero-proof"><span>01</span><p><strong>Source-led.</strong> Public imagery is an illustrative mockup; final relief details are confirmed before production.</p></div>
      </div>
      <Link ref={visualRef} className="zmi-hero-object" href={`/products/${product.slug}`} aria-label="Inspect the Kwekwe Gold Belt relief map">
        <span className="zmi-hero-object-index">B20 / KWEKWE</span>
        <Image src={ZMI_HERO_MEDIA} alt="Illustrative mockup of the Kwekwe Gold Belt A3 raised-relief geological map object" width={1120} height={1400} priority sizes="(max-width: 991px) 100vw, 55vw" />
        <span className="zmi-hero-overlay"><strong>Kwekwe Gold Belt</strong><small>Illustrative relief mockup · A3</small></span>
        <span className="zmi-hero-object-cue">Move across the relief <span aria-hidden="true">↗</span></span>
      </Link>
    </div></div>
  </section>;
}
