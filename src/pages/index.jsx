import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefHero from "@/components/relief/ReliefHero";
import ReliefFeatureStrip from "@/components/relief/ReliefFeatureStrip";
import ReliefProductGrid from "@/components/relief/ReliefProductGrid";
import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";

export default function Home() {
  const flagship = getCatalogueProducts().find((product) => product.launchStatus === "flagship") ?? getCatalogueProducts()[0];
  return <ReliefLayout>
    <SEO pageTitle="01GOLD Relief Maps" />
    <ReliefHero product={flagship} />
    <ReliefFeatureStrip />
    <section className="zmi-section"><div className="container"><p className="zmi-eyebrow">EXPLORE THE GROUND</p><h2>Relief maps from source-backed areas.</h2><p className="zmi-section-lede">Choose a listed area to inspect its map source and request a made-to-order relief. Kwekwe is the current priced offer; other verified areas are available to request while production details are confirmed.</p></div><ReliefProductGrid /></section>
    <section className="zmi-proof"><div className="container"><p className="zmi-eyebrow">FROM SHEET TO OBJECT</p><h2>Map face, raised terrain, physical surface.</h2><p>Each listing starts with an archived geological map source. The customer-facing visual is labelled according to what has actually been produced: render, sheet image or request-area reference.</p><Link className="zmi-button zmi-button-secondary" href="/contact">HOW IT IS MADE ↗</Link></div></section>
    <section className="zmi-section zmi-ordering"><div className="container"><p className="zmi-eyebrow">HOW ORDERING WORKS</p><h2>Order details confirmed directly.</h2><div className="zmi-steps"><span><b>01</b>Choose the relief map.</span><span><b>02</b>Send a structured order request.</span><span><b>03</b>We confirm details and send a Linkwa payment link manually.</span><span><b>04</b>Your relief is printed to order after payment confirmation.</span></div></div></section>
  </ReliefLayout>;
}
