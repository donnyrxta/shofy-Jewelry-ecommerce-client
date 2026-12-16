import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefHero from "@/components/relief/ReliefHero";
import ReliefFeatureStrip from "@/components/relief/ReliefFeatureStrip";
import ReliefBuyerTrust from "@/components/relief/ReliefBuyerTrust";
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
      <section className="zmi-section"><div className="container"><ReliefBuyerTrust /></div></section>
      <section className="zmi-section" aria-labelledby="collection-title"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">The collection</p><h2 id="collection-title">Choose the ground you know.</h2></div><p className="zmi-section-lede">Browse {products.length} Zimbabwean map subjects across gold districts, coalfields and mineral belts. Each raised printed geological map keeps its bulletin and area visible.</p></div><ReliefProductGrid products={products} limit={8} /><p className="zmi-section-more"><Link className="zmi-button zmi-button-secondary" href="/shop">Browse all approved map areas</Link></p></div></section>
      <section className="zmi-proof" id="provenance"><div className="container"><div className="zmi-proof-grid"><div><p className="zmi-eyebrow">From reference to raised print</p><h2>Real source references. Tangible map detail.</h2><p>These are physical raised printed geological maps, not flat posters or digital-only renders. Each listing names its map area and bulletin. Public imagery uses a reusable illustrative mockup; final crop, relief geometry and finish are confirmed before production.</p><Link className="zmi-button zmi-button-secondary" href="/contact#provenance">Read the process</Link></div><dl className="zmi-proof-facts"><div><dt>01 / Source</dt><dd>Archived geological survey sheet</dd></div><div><dt>02 / Object</dt><dd>A3 raised printed geological map with tactile surface detail</dd></div><div><dt>03 / Production</dt><dd>A3, printed to order by Zimbabwe Mining Intelligence</dd></div></dl></div></div></section>
      <section className="zmi-section zmi-ordering"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">How ordering works</p><h2>Choose your ground. Confirm the final print.</h2></div><p className="zmi-section-lede">Start with the current A3 format. We confirm the map, raised geometry, finish, price and delivery before sending a manual payment link.</p></div><div className="zmi-steps"><div><b>01</b><span>Choose the map subject, bulletin and current A3 format.</span></div><div><b>02</b><span>Send a structured order request.</span></div><div><b>03</b><span>Confirm production and delivery details.</span></div><div><b>04</b><span>Receive a manual Linkwa payment link.</span></div></div><div className="zmi-custom-area"><p>Want your own area raised? Send the nearest town, claim area or optional coordinates.</p><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></div></div></section>
      <section className="zmi-section"><div className="container"><ReliefPriceProof product={flagship} /></div></section>
      <section className="zmi-section"><div className="container"><ReliefChannelDoors product={flagship} /></div></section>
      <section className="zmi-section"><div className="container"><ReliefFaq /></div></section>
    </main>
  </ReliefLayout>;
}
