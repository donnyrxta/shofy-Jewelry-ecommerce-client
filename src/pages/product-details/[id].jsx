import Link from "next/link";
import ReliefMapGallery from "@/components/relief/ReliefMapGallery";
import { useState } from "react";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { getCatalogueProduct, getCatalogueProducts, getRelatedCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import { useCart } from "@/components/relief/CartContext";
import ReliefFaq from "@/components/relief/ReliefFaq";
import { breadcrumbSchema, faqSchema, productSchema } from "@/data/catalog/seo-content";
import { formatOptionsForProduct } from "@/data/catalog/format-options";
import ReliefFormatSelector from "@/components/relief/ReliefFormatSelector";
import ReliefPriceProof from "@/components/relief/ReliefPriceProof";
import ReliefSources from "@/components/relief/ReliefSources";
import ReliefBuyerTrust from "@/components/relief/ReliefBuyerTrust";
import { mapTrustFor } from "@/data/catalog/map-trust";
import { productCopyFor } from "@/data/catalog/product-copy";
import { campaignWhatsAppUrl } from "@/data/catalog/campaign-offer";

export function ProductDetailsPage({ product, related, canonicalPath = `/products/${product?.slug || ""}` }) {
  const { add } = useCart();
  const [message, setMessage] = useState("");
  if (!product) return <ReliefLayout><main className="zmi-page"><div className="container"><h1>Relief map not found.</h1><Link className="zmi-button zmi-button-primary" href="/shop">Browse relief maps</Link></div></main></ReliefLayout>;
  const priced = Number.isFinite(product.priceUsd);
  const formats = formatOptionsForProduct(product);
  const copy = product.copy || productCopyFor(product);
  const addProduct = (format = formats.find((item) => item.orderable)) => {
    if (!format?.orderable) {
      setMessage(`${format?.name || "This format"} is enquiry only. Use the request form to confirm it.`);
      return;
    }
    add({ ...product, selectedFormat: format.id, selectedFormatName: format.name });
    setMessage(`${product.displayTitle} added to your order request.`);
  };
  const trust = mapTrustFor(product);
  const faqs = [...copy.faqs, ...trust.faqs];
  const priceLabel = priced ? `US$${product.priceUsd.toFixed(2)}` : "Price on request";
  return <ReliefLayout><SEO pageTitle={trust.title} description={trust.description} imageAlt={product.mediaAssets[1].alt} ogType="product" canonicalPath={canonicalPath} image={product.mediaAssets[1].url} schemas={[productSchema(product), breadcrumbSchema([{ name: "ZMI Relief Maps", path: "/" }, { name: "Shop", path: "/shop" }, { name: product.title, path: canonicalPath }]), faqSchema(faqs)]} /><main className="zmi-detail"><div className="container">
    <nav className="zmi-breadcrumbs" aria-label="Breadcrumb"><Link href="/shop">Relief maps</Link><span>/</span><span>{product.area || product.tags[0]}</span></nav>
    <div className="zmi-detail-grid zmi-pdp-grid"><div className="zmi-pdp-intro"><p className="zmi-eyebrow">Physical raised geological map · Bulletin {product.bulletinId}</p><h1>{trust.subject} Geological Relief Map ({product.bulletinId})</h1><p className="zmi-pdp-benefit">{copy.heroLede}</p><p className="zmi-detail-lede">{trust.answer}</p></div><div className="zmi-detail-visual"><ReliefMapGallery key={product.slug} product={product} /></div>
      <div className="zmi-detail-copy zmi-pdp-purchase"><div className="zmi-detail-price">{priced ? <><span>From</span> {priceLabel}</> : priceLabel}<small>A3 · Printed to order</small></div>
        <p className="zmi-pdp-cost-note">Confirm the final crop, finish, delivery and total before payment. No automatic charge.</p>
        <div className="zmi-detail-actions"><a className="zmi-button zmi-button-primary" data-campaign-whatsapp href={campaignWhatsAppUrl(product)}>{priced ? "Request on WhatsApp ↗" : "Ask for a quote on WhatsApp ↗"}</a><button className="zmi-button zmi-button-secondary" data-add-product type="button" onClick={() => addProduct()}>{priced ? "Add to order request" : "Request this area"}</button></div>
        {message && <p className="zmi-success" role="status">{message}</p>}
        <dl className="zmi-product-specs"><div><dt>Format</dt><dd>A3</dd></div><div><dt>Production</dt><dd>Printed to order</dd></div><div><dt>Payment</dt><dd>Manual Linkwa link</dd></div></dl>
        <div className="zmi-provenance"><strong>{copy.sourceNote}</strong><span>{product.disclaimer}</span><Link href={`/sources/${product.bulletinId.toLowerCase()}`}>View bulletin reference ↗</Link><Link href="/corporate">Corporate enquiry ↗</Link></div>
      </div>
    </div>
    <section className="zmi-detail-section zmi-detail-section-full"><ReliefBuyerTrust product={product} /></section>
    <section className="zmi-detail-section" aria-labelledby="map-detail-title"><div><p className="zmi-eyebrow">Why this map</p><h2 id="map-detail-title">{copy.detailHeading}</h2></div><div><p className="zmi-section-lede">{copy.whatItShows}</p><p>{copy.whatYouReceive}</p></div></section>
    <section className="zmi-detail-section"><ReliefFormatSelector product={product} formats={formats} onOrder={addProduct} /></section>
    <section className="zmi-detail-section"><ReliefPriceProof product={product} /></section>
    <section className="zmi-detail-section"><ReliefSources product={product} /></section>
    <section className="zmi-detail-section"><ReliefFaq faqs={faqs} id="product-questions" /></section>
    {related.length > 0 && <section className="zmi-detail-section"><p className="zmi-eyebrow">Related areas</p><h2>Explore related map areas.</h2><div className="zmi-related">{related.map((item) => <Link href={`/products/${item.slug}`} key={item._id}><span>{item.bulletinId}</span>{item.title} ({item.bulletinId})<b aria-hidden="true">↗</b></Link>)}</div></section>}
    <div className="zmi-mobile-order"><div><strong>{product.displayTitle}</strong><span>{priced ? `From ${priceLabel} · A3` : "A3 · Price on request"}</span></div><button className="zmi-button zmi-button-primary" type="button" onClick={() => addProduct()}>{priced ? "Request order" : "Request quote"}</button></div>
  </div></main></ReliefLayout>;
}

export default ProductDetailsPage;

export function getStaticPaths() {
  return { paths: getCatalogueProducts().map((product) => ({ params: { id: product._id } })), fallback: false };
}

export function getStaticProps({ params }) {
  const product = getCatalogueProduct(params.id);
  return { props: { product: product || null, related: product ? getRelatedCatalogueProducts(product._id) : [] } };
}
