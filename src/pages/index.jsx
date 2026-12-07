import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefHero from "@/components/relief/ReliefHero";
import ReliefFeatureStrip from "@/components/relief/ReliefFeatureStrip";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";

export default function Home() {
  const products = getCatalogueProducts();
  const flagship = products.find((product) => product.launchStatus === "flagship") ?? products[0];
  return <ReliefLayout>
    <SEO />
    <main>
      <ReliefHero product={flagship} />
      <ReliefFeatureStrip />
      <section className="zmi-section"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">The map collection</p><h2>Geological relief maps.</h2></div><p className="zmi-section-lede">Choose a source-backed area, inspect its archived map sheet, then request an A3 raised relief made to order.</p></div><ReliefProductGrid products={products} /></div></section>
      <section className="zmi-proof" id="provenance"><div className="container"><div className="zmi-proof-grid"><div><p className="zmi-eyebrow">From sheet to object</p><h2>The source stays visible.</h2><p>Each listing starts with an archived geological map source. Product imagery is identified as a source sheet or a verified render, never passed off as a photograph of a finished print.</p><Link className="zmi-button zmi-button-secondary" href="/contact#provenance">Read the process</Link></div><dl className="zmi-proof-facts"><div><dt>01 / Source</dt><dd>Archived geological survey sheet</dd></div><div><dt>02 / Object</dt><dd>Raised-relief map prepared for the selected area</dd></div><div><dt>03 / Production</dt><dd>A3, printed to order by Zimbabwe Mining Intelligence</dd></div></dl></div></div></section>
      <section className="zmi-section zmi-ordering"><div className="container"><div className="zmi-section-heading"><div><p className="zmi-eyebrow">How ordering works</p><h2>Order details confirmed directly.</h2></div><p className="zmi-section-lede">No card details are collected here. Your request is structured for WhatsApp and followed by a manual Linkwa payment link.</p></div><div className="zmi-steps"><div><b>01</b><span>Choose the relief map.</span></div><div><b>02</b><span>Send a structured order request.</span></div><div><b>03</b><span>Confirm the details and receive a Linkwa payment link.</span></div><div><b>04</b><span>Your relief is printed after payment confirmation.</span></div></div><div className="zmi-custom-area"><p>Want your own area raised? Send the nearest town, claim area or optional coordinates.</p><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></div></div></section>
    </main>
  </ReliefLayout>;
}
