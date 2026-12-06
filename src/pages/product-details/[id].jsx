import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { getCatalogueProduct, getCatalogueProducts, getRelatedCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import { useCart } from "@/components/relief/CartContext";

export default function ProductDetailsPage({ product, related }) {
  const { add } = useCart();
  const [message, setMessage] = useState("");
  if (!product) return <ReliefLayout><main className="zmi-page"><div className="container"><h1>Relief map not found.</h1></div></main></ReliefLayout>;
  const priced = Number.isFinite(product.priceUsd);
  const image = product.imageURLs[0]?.url;
  return <ReliefLayout><SEO pageTitle={`${product.title} — ZMI Relief Maps`} /><main className="zmi-detail"><div className="container"><div className="zmi-detail-grid"><div className="zmi-detail-image"><Image src={image} alt={`${product.title} geological map`} width={1200} height={800} /></div><div className="zmi-detail-copy"><p className="zmi-eyebrow">{product.children}</p><h1>{product.title}</h1><p className="zmi-detail-lede">{product.description}</p><div className="zmi-detail-price">{priced ? "From US$400" : "Price confirmed after request"}<span>A3 · Printed to order</span></div><p className="zmi-render-caption">{product.renderCaption}</p><button className="zmi-button zmi-button-primary" onClick={() => { if (priced) { add(product); setMessage("Added to your order request."); } else { setMessage("This area is ready to request. Send the details for a price confirmation."); } }}>{priced ? "ADD TO ORDER REQUEST" : "REQUEST THIS AREA"}</button>{message && <p className="zmi-success" role="status">{message} <Link href="/cart">Continue to order details ↗</Link></p>}<div className="zmi-provenance"><strong>Source-backed product</strong><span>{product.sourceAssetCount} archived map source{product.sourceAssetCount === 1 ? "" : "s"} recorded for this area.</span><span>{product.disclaimer}</span></div></div></div><section className="zmi-detail-section"><p className="zmi-eyebrow">ORDERING</p><h2>Confirmed directly, paid by manual Linkwa link.</h2><p>Send the order request, we confirm the details and delivery with you, then create and send a Linkwa payment link manually. This site does not take card details.</p></section>{related.length > 0 && <section className="zmi-detail-section"><p className="zmi-eyebrow">RELATED AREAS</p><div className="zmi-related">{related.map((item) => <Link href={`/product-details/${item._id}`} key={item._id}>{item.title} ↗</Link>)}</div></section>}</div></main></ReliefLayout>;
}

export function getStaticPaths() {
  return { paths: getCatalogueProducts().map((product) => ({ params: { id: product._id } })), fallback: false };
}

export function getStaticProps({ params }) {
  const product = getCatalogueProduct(params.id);
  return { props: { product: product || null, related: product ? getRelatedCatalogueProducts(product._id) : [] } };
}
