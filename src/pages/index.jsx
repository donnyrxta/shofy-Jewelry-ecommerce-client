import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefHero from "@/components/relief/ReliefHero";
import ReliefFeatureStrip from "@/components/relief/ReliefFeatureStrip";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import ReliefFaq from "@/components/relief/ReliefFaq";
import ReliefPriceProof from "@/components/relief/ReliefPriceProof";
import ReliefChannelDoors from "@/components/relief/ReliefChannelDoors";
import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import { faqSchema, itemListSchema } from "@/data/catalog/seo-content";

export default function Home() {
  const products = getCatalogueProducts();
  const flagship = products.find((product) => product.launchStatus === "flagship") ?? products[0];
  return <ReliefLayout>
    <SEO schemas={[itemListSchema(products), faqSchema()]} />
    <main>
      <ReliefHero product={flagship} />
      <ReliefFeatureStrip />
      <section className="zmi-section" aria-labelledby="collection-title"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">The collection</p><h2 id="collection-title">Ground, with a point of view.</h2></div><p className="zmi-section-lede">Browse approved Zimbabwe map areas. The display name carries the story; the bulletin and source sheet carry the proof.</p></div><ReliefProductGrid products={products} limit={8} /><p className="zmi-section-more"><Link className="zmi-button zmi-button-secondary" href="/shop">Browse all approved map areas</Link></p></div></section>
      <section className="zmi-proof" id="provenance"><div className="container"><div className="zmi-proof-grid"><div><p className="zmi-eyebrow">From sheet to object</p><h2>The source stays visible.</h2><p>Each listing is tied to a verified map area. Public product imagery uses a reusable illustrative mockup, while final relief geometry and finish are confirmed before production.</p><Link className="zmi-button zmi-button-secondary" href="/contact#provenance">Read the process</Link></div><dl className="zmi-proof-facts"><div><dt>01 / Source</dt><dd>Archived geological survey sheet</dd></div><div><dt>02 / Object</dt><dd>Raised-relief object prepared for the selected area</dd></div><div><dt>03 / Production</dt><dd>A3, printed to order by Zimbabwe Mining Intelligence</dd></div></dl></div></div></section>
      <section className="zmi-section zmi-ordering"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">How ordering works</p><h2>Choose the object. Confirm the details.</h2></div><p className="zmi-section-lede">The current A3 format is the orderable entry point. Larger formats are handled as enquiries until their production details are confirmed.</p></div><div className="zmi-steps"><div><b>01</b><span>Choose the area and the current A3 format.</span></div><div><b>02</b><span>Send a structured order request.</span></div><div><b>03</b><span>Confirm production and delivery details.</span></div><div><b>04</b><span>Receive a manual Linkwa payment link.</span></div></div><div className="zmi-custom-area"><p>Want your own area raised? Send the nearest town, claim area or optional coordinates.</p><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></div></div></section>
      <section className="zmi-section"><div className="container"><ReliefPriceProof product={flagship} /></div></section>
      <section className="zmi-section"><div className="container"><ReliefChannelDoors product={flagship} /></div></section>
      <section className="zmi-section"><div className="container"><ReliefFaq /></div></section>
    </main>
  </ReliefLayout>;
}
