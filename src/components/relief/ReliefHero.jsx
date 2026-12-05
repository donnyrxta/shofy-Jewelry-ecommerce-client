import Link from "next/link";
import Image from "next/image";

export default function ReliefHero({ product }) {
  return (
    <section className="zmi-hero">
      <div className="container">
        <div className="zmi-hero-grid">
          <div className="zmi-hero-copy">
            <p className="zmi-eyebrow">KWEKWE GOLD BELT</p>
            <h1>GOLDCOUNTRY, RAISED.</h1>
            <p className="zmi-lede">The Kwekwe greenstone belt as a hand-finished relief you can read with your eyes and your fingertips.</p>
            <div className="zmi-hero-price">From US$400 <span>A3. Printed to order.</span></div>
            <div className="zmi-actions"><Link className="zmi-button zmi-button-primary" href={`/product-details/${product._id}`}>VIEW THE RELIEF ↗</Link><Link className="zmi-button zmi-button-secondary" href="/contact">HOW IT IS MADE</Link></div>
            <p className="zmi-trust">PRINTED BY ZIMBABWE MINING INTELLIGENCE</p>
          </div>
          <Link className="zmi-hero-object" href={`/product-details/${product._id}`}>
            <Image src={product.img} alt="Kwekwe Gold Belt geological map sheet presented as a relief-map product" width={1200} height={794} priority />
          </Link>
        </div>
      </div>
    </section>
  );
}
