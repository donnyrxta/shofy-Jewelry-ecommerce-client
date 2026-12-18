import Link from "next/link";
import Head from "next/head";
import { useRef } from "react";
import { ZMI_HERO_MEDIA, studySrcSet } from "@/data/catalog/media";
import { priceLabel } from "@/data/catalog/discovery";
import Mark from "./Mark";

const alt = "A fingertip traces the ridges of a coloured relief map in warm light. Format illustration only.";
const caption = "Format illustration · No verified terrain shown";

const srcSet = studySrcSet(ZMI_HERO_MEDIA, 1120);
const sizes = "(max-width: 760px) 95vw, (max-width: 1450px) 55vw, 800px";

export default function ReliefHero({ product }) {
  const modal = useRef(null);
  const route = `/products/${product.slug}`;
  return <section className="container zmi-native-hero" aria-labelledby="hero-title">
    <div className="zmi-native-hero-content">
      <p className="zmi-eyebrow">Zimbabwe’s geology in raised relief</p>
      <h1 id="hero-title">Know your<br />ground.<br /><em>Feel its depth.</em></h1>
      <p className="lede">Discover Zimbabwe’s geological heritage in three dimensions. Physical raised-relief maps of the places that matter to you.</p>
      <div className="zmi-actions">
        <Link href="/shop" className="zmi-button zmi-button-ink">Explore the Collection</Link>
        <Link href={route} className="zmi-text-link">Discover Kwekwe {product.bulletinId}</Link>
      </div>
    </div>
    <figure className="zmi-native-hero-thumb">
      <Head><link rel="preload" as="image" imageSrcSet={srcSet} imageSizes={sizes} /></Head>
      <img src={ZMI_HERO_MEDIA} srcSet={srcSet} sizes={sizes} width="1120" height="1400" alt={alt} loading="eager" />
      <button type="button" className="zoom-control" aria-haspopup="dialog" aria-label="Enlarge format illustration" onClick={() => modal.current?.showModal()}><Mark name="zoom" size={18} /></button>
      <figcaption>
        <Link href={route} className="hero-offer">
          <span><strong>{product.copy.sourceSubject} · Bulletin {product.bulletinId}</strong><small>{product.size} · Made to order</small></span>
          <strong>{priceLabel(product)}</strong>
        </Link>
        <span className="image-note">{caption}</span>
      </figcaption>
    </figure>
    <dialog ref={modal} className="media-dialog" aria-label="Raised map format illustration" onClick={event => { if (event.target === event.currentTarget) modal.current.close(); }}>
      <button type="button" className="zoom-control" aria-label="Close enlarged image" onClick={() => modal.current.close()}><Mark name="close" /></button>
      <img src={ZMI_HERO_MEDIA} alt={alt} width="1120" height="1400" loading="lazy" />
      <p>{caption}</p>
    </dialog>
  </section>;
}
