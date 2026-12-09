import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { getCatalogueProducts, getCatalogueProductsByBulletin } from "@/data/catalog/catalogue-adapter";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { breadcrumbSchema, itemListSchema } from "@/data/catalog/seo-content";

export default function SourcePage({ bulletin, products }) {
  const sourceSubject = products[0]?.copy?.sourceSubject || products[0]?.area || "Zimbabwe";
  return <ReliefLayout><SEO pageTitle={`${sourceSubject} Bulletin ${bulletin} Raised Map | ZMI`} description={`Explore ${sourceSubject} and related products tied to bulletin ${bulletin}. Raised printed geological maps with visible area references, tactile A3 detail and confirmed production.`} canonicalPath={`/sources/${bulletin.toLowerCase()}`} schemas={[breadcrumbSchema([{ name: "ZMI Relief Maps", path: "/" }, { name: "Sources", path: "/corporate" }, { name: `Bulletin ${bulletin}`, path: `/sources/${bulletin.toLowerCase()}` }]), itemListSchema(products)]} /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">Sources / Bulletin reference</p><h1>Bulletin {bulletin}: {sourceSubject}, raised in print.</h1><p className="zmi-section-lede">This source index groups {products.length} {products.length === 1 ? "raised printed geological map" : "raised printed geological maps"} carrying bulletin reference {bulletin}. Follow the area and source subject into the physical A3 product; final crop, relief geometry, finish and delivery are confirmed before production.</p></div>
    <section className="zmi-source-intro"><div><p className="zmi-eyebrow">Index record</p><h2>One bulletin. A physical map reference.</h2><p>{sourceSubject} is the listed source subject for {bulletin}. Use the product page to inspect its area, raised A3 format, image status and order route. The catalogue publishes the reference it has; it does not claim a geological opinion, title, grade, resources or reserves.</p></div><dl><div><dt>Bulletin</dt><dd>{bulletin}</dd></div><div><dt>Products</dt><dd>{products.length}</dd></div><div><dt>Publisher</dt><dd>Zimbabwe Mining Intelligence</dd></div></dl></section>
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
