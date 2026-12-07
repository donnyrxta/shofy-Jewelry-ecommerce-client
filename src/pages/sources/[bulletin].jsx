import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { getCatalogueProducts, getCatalogueProductsByBulletin } from "@/data/catalog/catalogue-adapter";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { breadcrumbSchema, itemListSchema } from "@/data/catalog/seo-content";

export default function SourcePage({ bulletin, products }) {
  return <ReliefLayout><SEO pageTitle={`Geological Survey Bulletin ${bulletin} Products | ZMI Relief Maps`} description={`Browse ZMI Relief Maps products connected to catalogue bulletin reference ${bulletin}. Area, source and production status remain visible before order confirmation.`} canonicalPath={`/sources/${bulletin.toLowerCase()}`} schemas={[breadcrumbSchema([{ name: "ZMI Relief Maps", path: "/" }, { name: "Sources", path: "/corporate" }, { name: `Bulletin ${bulletin}`, path: `/sources/${bulletin.toLowerCase()}` }]), itemListSchema(products)]} /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">Sources / Bulletin reference</p><h1>Bulletin {bulletin}, in physical form.</h1><p className="zmi-section-lede">This catalogue page groups ZMI Relief Maps products carrying bulletin reference {bulletin}. The reference identifies the listed area; final relief geometry, finish and delivery are confirmed before production.</p></div>
    <section className="zmi-source-intro"><div><p className="zmi-eyebrow">Index record</p><h2>Place first. Proof beside it.</h2><p>Use the product pages to inspect the map area, display name, current A3 format, image status and order route. The catalogue publishes the reference it has; it does not claim a geological opinion, title, grade, resources or reserves.</p></div><dl><div><dt>Bulletin</dt><dd>{bulletin}</dd></div><div><dt>Products</dt><dd>{products.length}</dd></div><div><dt>Publisher</dt><dd>Zimbabwe Mining Intelligence</dd></div></dl></section>
    <section className="zmi-source-products"><p className="zmi-eyebrow">Related products</p><ReliefProductGrid products={products} /></section>
    <p className="zmi-corporate-note"><Link href="/corporate">Need a procurement or consultancy brief? Open the corporate route ↗</Link></p>
  </div></main></ReliefLayout>;
}

export function getStaticPaths() {
  const bulletins = [...new Set(getCatalogueProducts().map((product) => product.bulletinId.toLowerCase()))];
  return { paths: bulletins.map((bulletin) => ({ params: { bulletin } })), fallback: false };
}

export function getStaticProps({ params }) {
  const bulletin = String(params.bulletin).toUpperCase();
  return { props: { bulletin, products: getCatalogueProductsByBulletin(bulletin) } };
}
