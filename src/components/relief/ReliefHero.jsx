import Link from "next/link";
import Image from "next/image";
import { ZMI_HERO_MEDIA } from "@/data/catalog/media";
import { campaignWhatsAppUrl } from "@/data/catalog/campaign-offer";

export default function ReliefHero({ product }) {
  return <section className="tp-slider-area zmi-native-hero p-relative z-index-1">
    <div className="tp-slider-active tp-slider-variation swiper-container">
      <div className="tp-slider-item tp-slider-height d-flex align-items-center zmi-native-hero-slide">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-5 col-lg-6 col-md-6">
              <div className="tp-slider-content p-relative z-index-1 zmi-native-hero-content" data-enter>
                <span className="zmi-native-hero-kicker">ZMI RELIEF MAPS · KWEKWE GOLD BELT · B20</span>
                <h1 className="tp-slider-title">You read the ground differently.</h1>
                <p className="zmi-native-hero-lede">Raised printed geological maps of Zimbabwe, with source-linked detail you can see and feel. Start with the B20 Kwekwe Gold Belt: a made-to-order A3 map for the desk, boardroom or collection.</p>
                <p className="zmi-native-hero-price"><span>From</span> US${product.priceUsd.toFixed(2)} <small>A3 · Printed to order · Delivery confirmed separately</small></p>
                <div className="tp-slider-btn zmi-native-hero-actions">
                  <a href={campaignWhatsAppUrl(product)} className="tp-btn tp-btn-2 zmi-native-hero-primary">Request on WhatsApp <span aria-hidden="true">↗</span></a>
                  <Link href={`/products/${product.slug}`} className="zmi-native-hero-secondary">Inspect the raised map</Link>
                </div>
                <p className="zmi-native-hero-proof"><strong>Source-linked detail. Tactile relief.</strong> Public imagery is an illustrative mockup; final map crop, relief geometry and finish are confirmed before production.</p>
              </div>
            </div>
            <div className="col-xl-7 col-lg-6 col-md-6">
              <Link href={`/products/${product.slug}`} className="tp-slider-thumb text-end zmi-native-hero-thumb" aria-label="Inspect the Kwekwe Gold Belt relief map">
                <Image src={ZMI_HERO_MEDIA} alt="Illustrative mockup of the B20 Kwekwe Gold Belt A3 raised printed geological map" width={1120} height={1400} priority sizes="(max-width: 767px) 100vw, 58vw" />
                <span className="zmi-native-hero-label"><strong>Kwekwe Gold Belt</strong><small>Illustrative relief mockup · A3</small></span>
                <span className="zmi-native-hero-index">B20 / KWEKWE</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
