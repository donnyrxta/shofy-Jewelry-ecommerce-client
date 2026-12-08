import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { getCatalogueProduct, getCatalogueProducts, getRelatedCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import { useCart } from "@/components/relief/CartContext";
import { mediaForRecord } from "@/data/catalog/media";
import ReliefFaq from "@/components/relief/ReliefFaq";
import { breadcrumbSchema, faqSchema, productSchema } from "@/data/catalog/seo-content";
import { formatOptionsForProduct } from "@/data/catalog/format-options";
import ReliefFormatSelector from "@/components/relief/ReliefFormatSelector";
import ReliefPriceProof from "@/components/relief/ReliefPriceProof";
import ReliefSources from "@/components/relief/ReliefSources";
import ReliefChannelDoors from "@/components/relief/ReliefChannelDoors";
import { productCopyFor } from "@/data/catalog/product-copy";
import { campaignWhatsAppUrl } from "@/data/catalog/campaign-offer";

export function ProductDetailsPage({ product, related, canonicalPath = `/products/${product?.slug || ""}` }) {
  const { add } = useCart();
  const [message, setMessage] = useState("");
  if (!product) return <ReliefLayout><main className="zmi-page"><div className="container"><h1>Relief map not found.</h1><Link className="zmi-button zmi-button-primary" href="/shop">Browse relief maps</Link></div></main></ReliefLayout>;
  const priced = Number.isFinite(product.priceUsd);
  const gallery = mediaForRecord(product);
  const formats = formatOptionsForProduct(product);
  const copy = productCopyFor(product);
  const addProduct = (format = formats.find((item) => item.orderable)) => {
    if (!format?.orderable) {
      setMessage(`${format?.name || "This format"} is enquiry only. Use the request form to confirm it.`);
      return;
    }
    add({ ...product, selectedFormat: format.id, selectedFormatName: format.name });
    setMessage(`${product.displayTitle} added to your order request.`);
  };
  const faqs = [
    { question: "Is this a geological report?", answer: "No. This is a physical raised-relief map object, not a geological report or professional opinion." },
    { question: "Is the image a finished print?", answer: "No. The current catalogue uses a reusable illustrative mockup. It is not a photograph of a completed print or a map-accurate terrain render." },
    { question: "How do I order this map?", answer: "Send an order request through the shop. Zimbabwe Mining Intelligence confirms the map, production and delivery details on WhatsApp, then sends a Linkwa payment link manually." },
    { question: "Does this map establish title, grade, resources or reserves?", answer: product.disclaimer },
  ];
  return <ReliefLayout><SEO pageTitle={`${product.title} Relief Map, A3 From US$400.95 | ZMI Relief Maps`} description={product.copy?.metaDescription} canonicalPath={canonicalPath} image={product.img} schemas={[productSchema(product), breadcrumbSchema([{ name: "ZMI Relief Maps", path: "/" }, { name: "Shop", path: "/shop" }, { name: product.title, path: canonicalPath }]), faqSchema(faqs)]} /><main className="zmi-detail"><div className="container">
    <nav className="zmi-breadcrumbs" aria-label="Breadcrumb"><Link href="/shop">Relief maps</Link><span>/</span><span>{product.area || product.tags[0]}</span></nav>
    <div className="zmi-detail-grid"><div className="zmi-detail-visual"><div className="zmi-detail-image"><Image src={product.img} alt={`${product.title} illustrative mockup of an A3 raised-relief geological map`} width={1200} height={900} priority sizes="(max-width: 991px) 100vw, 58vw" /><span className="zmi-detail-overlay"><strong>{product.title}</strong><small>{product.bulletinId} · {product.province || "Zimbabwe"}</small></span></div><div className="zmi-detail-gallery">{gallery.map((image) => <Image key={image} src={image} alt="" width={180} height={120} sizes="180px" />)}</div><span>{product.displaySubtitle} · Illustrative product mockup</span></div>
      <div className="zmi-detail-copy"><p className="zmi-eyebrow">{product.children} / {product.bulletinId}</p><h1>{product.displayTitle}</h1><p className="zmi-detail-lede">{copy.heroLede}</p><div className="zmi-detail-price">{priced ? <><span>From</span> US$400.95</> : "Price on request"}<small>A3 · Printed to order</small></div>
        <p className="zmi-render-caption">{product.renderCaption}</p>
        <div className="zmi-detail-actions"><a className="zmi-button zmi-button-primary" data-campaign-whatsapp href={campaignWhatsAppUrl(product)}>Request this relief on WhatsApp ↗</a><button className="zmi-button zmi-button-secondary" data-add-product type="button" onClick={addProduct}>{priced ? "Add to order request" : "Request this area"}</button><Link className="zmi-button zmi-button-secondary" href="/contact">How it is made</Link></div>
        {message && <p className="zmi-success" role="status">{message}</p>}
        <dl className="zmi-product-specs"><div><dt>Format</dt><dd>A3</dd></div><div><dt>Production</dt><dd>Printed to order</dd></div><div><dt>Payment</dt><dd>Manual Linkwa link</dd></div></dl>
        <div className="zmi-provenance"><strong>{copy.sourceNote}</strong><span>{copy.imageDisclosure}</span><span>{product.disclaimer}</span></div>
      </div>
    </div>
    <section className="zmi-detail-section"><ReliefFormatSelector product={product} formats={formats} onOrder={addProduct} /></section>
    <section className="zmi-detail-section"><ReliefPriceProof product={product} /></section>
    <section className="zmi-detail-section"><ReliefSources product={product} /></section>
    <section className="zmi-detail-section"><ReliefChannelDoors product={product} /></section>
    <section className="zmi-detail-section"><ReliefFaq faqs={faqs} id="product-questions" /></section>
    {related.length > 0 && <section className="zmi-detail-section"><p className="zmi-eyebrow">Related areas</p><h2>Other ground to inspect.</h2><div className="zmi-related">{related.map((item) => <Link href={`/products/${item.slug}`} key={item._id}><span>{item.bulletinId}</span>{item.title}<b aria-hidden="true">↗</b></Link>)}</div></section>}
    <div className="zmi-mobile-order"><div><strong>{product.displayTitle}</strong><span>{priced ? "From US$400.95 · A3" : "A3 · Price on request"}</span></div><button className="zmi-button zmi-button-primary" type="button" onClick={() => addProduct()}>Request order</button></div>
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
