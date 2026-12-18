import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefMapGallery from "@/components/relief/ReliefMapGallery";
import ReliefFaq from "@/components/relief/ReliefFaq";
import ReliefFormatSelector from "@/components/relief/ReliefFormatSelector";
import ReliefBuyerTrust from "@/components/relief/ReliefBuyerTrust";
import { getCatalogueProduct, getCatalogueProducts, getRelatedCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import { breadcrumbSchema, faqSchema, productSchema } from "@/data/catalog/seo-content";
import { priceLabel } from "@/data/catalog/pricing";
import { mapTrustFor } from "@/data/catalog/map-trust";

export function ProductDetailsPage({ product, related, canonicalPath = `/products/${product?.slug || ""}` }) {
  if (!product) return <ReliefLayout><main className="container zmi-page"><h1>Relief map not found.</h1><Link href="/shop">Explore the collection</Link></main></ReliefLayout>;
  const facts = mapTrustFor(product);
  const faqs = [...product.copy.faqs, ...facts.faqs];
  const social = product.mediaAssets.find(asset => asset.kind === "illustrative");
  const trail = [{ name: "ZMI Relief Maps", path: "/" }, { name: "Explore Maps", path: "/shop" }, { name: facts.subject + " " + facts.bulletin, path: canonicalPath }];
  return <ReliefLayout>
    <SEO pageTitle={facts.title} description={facts.description} imageAlt={social.alt} ogType="product" canonicalPath={canonicalPath} image={social.url} schemas={[productSchema(product), breadcrumbSchema(trail), faqSchema(faqs)]} />
    <main className="zmi-detail container">
      <nav className="zmi-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/shop">Explore Maps</Link><span>/</span><span>{facts.bulletin}</span></nav>
      <div className="zmi-pdp-grid">
        <div className="zmi-pdp-intro">
          <p className="zmi-eyebrow">Geological relief map</p>
          <h1>{facts.subject} <span>({facts.bulletin})</span></h1>
          <p className="lede">A physical geological map of {facts.subject}, raised in relief and made to order.</p>
        </div>
        <div className="zmi-detail-visual"><ReliefMapGallery key={product.slug} product={product} /></div>
        <div className="zmi-pdp-purchase">
          <ReliefFormatSelector key={product.slug} product={product} />
          <p className="fine">Confirm the crop, relief, total and delivery before payment. ZMI sends a manual Linkwa link after you agree.</p>
          <dl className="specs">
            <div><dt>Edition</dt><dd><Link href={`/sources/${facts.bulletin.toLowerCase()}`}>Bulletin {facts.bulletin}</Link></dd></div>
            <div><dt>A3 Section</dt><dd>420 × 297 mm nominal</dd></div>
            <div><dt>Production</dt><dd>Made to order</dd></div>
          </dl>
        </div>
      </div>
      <ReliefBuyerTrust product={product} />
      <ReliefFaq faqs={faqs} id="product-questions" />
      {related.length > 0 && <section className="related"><p className="zmi-eyebrow">Related editions</p>
        <h2>Explore related maps.</h2>
        <div>{related.map(item => <Link href={`/products/${item.slug}`} key={item._id}><span>{item.bulletinId}</span>{item.copy.sourceSubject}<small>{priceLabel(item)}</small></Link>)}</div>
      </section>}
    </main>
  </ReliefLayout>;
}

export default ProductDetailsPage;

export function getStaticPaths() {
  return { paths: getCatalogueProducts().map(product => ({ params: { id: product._id } })), fallback: false };
}

export function getStaticProps({ params }) {
  const product = getCatalogueProduct(params.id);
  return { props: { product: product || null, related: product ? getRelatedCatalogueProducts(product._id) : [] } };
}
