import Link from "next/link";
import Image from "next/image";
import { ZMI_HERO_MEDIA } from "@/data/catalog/media";
import { campaignWhatsAppUrl } from "@/data/catalog/campaign-offer";

export default function ReliefHero({ product }) {
  return <section className="tp-slider-area zmi-native-hero zmi-atelier-hero p-relative z-index-1" aria-labelledby="hero-title">
    <div className="tp-slider-active tp-slider-variation">
      <div className="tp-slider-item tp-slider-height d-flex align-items-center zmi-native-hero-slide">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-xl-5 col-lg-5 col-md-6">
              <div className="tp-slider-content zmi-native-hero-content" data-enter>
                <p className="zmi-native-hero-kicker">Raised printed geological maps of Zimbabwe</p>
                <h1 id="hero-title" className="tp-slider-title">See the ground in three dimensions.</h1>
                <p className="zmi-native-hero-lede">Bring Zimbabwe’s geological heritage off the page and into the room. Physical maps with raised detail you can see and feel, for mine owners, geology teams, investors and collectors.</p>
                <div className="zmi-hero-offer">
                  <Link href={`/products/${product.slug}`}>Kwekwe Gold Belt · Bulletin {product.bulletinId} ↗</Link>
                  <p className="zmi-native-hero-price"><span>From</span> US${product.priceUsd.toFixed(2)} <small>A3 · Made to order · Delivery confirmed separately</small></p>
                </div>
                <div className="tp-slider-btn zmi-native-hero-actions">
                  <Link href="/shop" className="tp-btn tp-btn-2 zmi-native-hero-primary">Find your map <span aria-hidden="true">↗</span></Link>
                  <a href={campaignWhatsAppUrl(product)} className="zmi-native-hero-secondary">Enquire about Kwekwe</a>
                </div>
                <p className="zmi-native-hero-proof">Confirm the exact sheet, crop, relief and total cost before payment. The current image is a format illustration, not a finished-print photograph or surveyed terrain render.</p>
              </div>
            </div>
            <div className="col-xl-7 col-lg-7 col-md-6">
              <Link href={`/products/${product.slug}`} className="tp-slider-thumb zmi-native-hero-thumb" aria-label="Inspect the Kwekwe Gold Belt listing">
                <Image src={ZMI_HERO_MEDIA} alt="Illustrative format preview of a raised printed geological map; not verified Kwekwe terrain." width={1120} height={1400} priority sizes="(max-width: 767px) 100vw, 58vw" />
                <span className="zmi-native-hero-label"><strong>Physical raised-map format</strong><small>Illustrative preview · not a product photograph</small></span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
