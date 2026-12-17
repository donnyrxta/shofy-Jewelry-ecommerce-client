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
    <SEO pageTitle="Zimbabwe Geological Relief Maps | Find Your Ground | ZMI" description="Explore A3 raised printed geological maps of Zimbabwe. Find your district, gold belt or coalfield by bulletin; Kwekwe B20 from US$400.95. Made to order." schemas={[itemListSchema(products), faqSchema()]} />
    <main>
      <ReliefHero product={flagship} />
      <ReliefFeatureStrip />
      <section className="zmi-section" aria-labelledby="collection-title"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">The collection</p><h2 id="collection-title">Find the ground that matters to you.</h2></div><p className="zmi-section-lede">Explore {products.length} Zimbabwean map subjects, from gold belts and coalfields to historic geological districts. Search by area or bulletin number.</p></div><form className="zmi-collection-search" action="/search" method="get"><label htmlFor="home-map-search">Search by area or bulletin</label><div><input id="home-map-search" name="q" type="search" placeholder="e.g. Kwekwe, Shamva or B20" required /><button type="submit" className="zmi-button zmi-button-primary">Find a map</button></div></form><ReliefProductGrid products={products} limit={8} /><p className="zmi-section-more"><Link className="zmi-button zmi-button-secondary" href="/shop">Browse all map areas</Link></p></div></section>
      <section className="zmi-proof" id="provenance"><div className="container"><div className="zmi-proof-grid"><div><p className="zmi-eyebrow">From reference to raised print</p><h2>A physical map. A named geological reference.</h2><p>Imagine bringing a district your team knows into a meeting, placing it on the table and discussing the map together. Every listing identifies the geological bulletin and map area; the raised physical format is made to order. Current imagery illustrates format only.</p><Link className="zmi-button zmi-button-secondary" href="/contact#provenance">Explore the process</Link></div><dl className="zmi-proof-facts"><div><dt>Source</dt><dd>Archived geological survey sheet</dd></div><div><dt>Format</dt><dd>A3 raised printed geological map with tactile surface detail</dd></div><div><dt>Production</dt><dd>A3, printed to order by Zimbabwe Mining Intelligence</dd></div></dl></div></div></section>
      <section className="zmi-section zmi-audience" aria-labelledby="audience-title"><div className="container"><h2 id="audience-title">Make the ground part of the conversation.</h2><div className="zmi-audience-grid"><article><h3>Mine owners and geology teams</h3><p>Put a named map reference on the table for discussion and orientation alongside your existing technical records.</p></article><article><h3>Investors and consultancies</h3><p>Bring context to presentations and discussions with a physical representation of a named map area.</p><Link href="/corporate">Discuss a corporate order ↗</Link></article><article><h3>Collectors and Zimbabweans abroad</h3><p>Own a tactile depiction of a district connected to your work, heritage or interests.</p></article></div></div></section>
      <section className="zmi-section"><div className="container"><ReliefBuyerTrust /></div></section>
      <section className="zmi-section zmi-ordering"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">How ordering works</p><h2>From your map request to production.</h2></div><p className="zmi-section-lede">Choose the A3 map you want. We confirm the source, crop, finish, price and delivery before you receive a payment link.</p></div><div className="zmi-steps"><div><b>01</b><span>Choose the map subject, bulletin and current A3 format.</span></div><div><b>02</b><span>Send a structured order request.</span></div><div><b>03</b><span>Confirm production and delivery details.</span></div><div><b>04</b><span>Receive a manual Linkwa payment link.</span></div></div><div className="zmi-custom-area"><p>Want your own area raised? Send the nearest town, claim area or optional coordinates.</p><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></div></div></section>
      <section className="zmi-section"><div className="container"><ReliefPriceProof product={flagship} /></div></section>
      <section className="zmi-section"><div className="container"><ReliefChannelDoors product={flagship} /></div></section>
      <section className="zmi-section"><div className="container"><ReliefFaq /></div></section>
    </main>
  </ReliefLayout>;
}
