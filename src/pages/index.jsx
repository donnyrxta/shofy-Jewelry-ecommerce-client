import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefHero from "@/components/relief/ReliefHero";
import ReliefFeatureStrip from "@/components/relief/ReliefFeatureStrip";
import ReliefSearch from "@/components/relief/ReliefSearch";
import ReliefFaq from "@/components/relief/ReliefFaq";
import ReliefStudies, { Study } from "@/components/relief/ReliefStudies";
import Mark from "@/components/relief/Mark";
import { getCatalogueProducts } from "@/data/catalog/catalogue-adapter";
import { flagship, priceLabel, highlights, collections, byCollection } from "@/data/catalog/discovery";
import { faqSchema, itemListSchema } from "@/data/catalog/seo-content";

const products = getCatalogueProducts();
const formatDetails = ["concept-macro", "catalogue-07", "catalogue-11"];
const spaces = [
  ["Mining professionals", "Bring familiar ground into the conversation.", "zmi-hero", "/shop"],
  ["Corporate teams", "Give geological heritage a presence in the boardroom.", "gemini-01", "/corporate"],
  ["Collectors", "Own a representation of a place that matters to you.", "concept-card", "/shop"],
];
const orderSteps = [
  ["location", "Choose", "Find the map area and bulletin. Send your selection or request a custom area."],
  ["check", "Confirm", "Agree on the proposed crop, physical specifications, total price and delivery with ZMI."],
  ["message", "Order", "Receive the confirmed order details and a manual Linkwa payment link on WhatsApp."],
];

function Highlights() {
  return <section id="collection" className="highlights" aria-labelledby="collection-title">
    <div>
      <p className="zmi-eyebrow">Featured editions</p>
      <h2 id="collection-title">Find the ground<br />that matters<br />to you.</h2>
      <p>Explore Zimbabwe’s historic geological districts, gold belts, coalfields and mineral belts.</p>
      <ReliefSearch id="home-map-search" />
      <Link className="zmi-text-link" href="/shop">Explore All {products.length} Maps</Link>
    </div>
    <div>
      <div className="feature-cards">{highlights.map((product, index) =>
        <Link key={product.slug} href={`/products/${product.slug}`} className="feature-card">
          <Study name={formatDetails[index]} decorative />
          <span className="bulletin">Bulletin {product.bulletinId}</span>
          <div><h3>{product.copy.sourceSubject}</h3><span>{priceLabel(product)}</span></div>
        </Link>
      )}</div>
      <p className="image-note">Images illustrate the relief format. Each bulletin identifies a separate map edition.</p>
    </div>
  </section>;
}

function Collections() {
  return <section className="collections" aria-labelledby="collections-title">
    <div><p className="zmi-eyebrow">The catalogue</p><h2 id="collections-title">Explore by <br />collection.</h2></div>
    <div>{collections.map(group => {
      const count = byCollection(products, group.id).length;
      return <Link href={`/shop?collection=${group.id}`} key={group.id}>
        <Study name={group.photo} decorative /><h3>{group.label}</h3><span>{count} editions</span>
      </Link>;
    })}</div>
  </section>;
}

function Provenance() {
  return <section className="origin" id="provenance" aria-labelledby="origin-title">
    <div><p className="zmi-eyebrow">Source and provenance</p>
      <h2 id="origin-title">Every map tells a geological story.</h2>
      <p>Each edition pairs a named area with a geological bulletin. Before we make your map, we check which source artwork is approved for use and confirm the crop, physical relief and finish with you.</p>
      <p className="fine">A display map cannot establish mineral grade, resources, reserves, ownership, claim boundaries or investment returns. It cannot replace a geological report or fieldwork.</p>
      <Link className="zmi-text-link" href="/contact#limits">Technical limitations</Link>
    </div>
    <div className="bulletin-links"><h3>Bulletin references</h3>
      {highlights.map(p => <Link key={p.slug} href={`/sources/${p.bulletinId.toLowerCase()}`}>
        <span>{p.bulletinId}</span>{p.copy.sourceSubject}<Mark name="book" /></Link>)}
    </div>
  </section>;
}

export default function Home() {
  return <ReliefLayout>
    <SEO pageTitle="Zimbabwe Geological Relief Maps | ZMI" description={`Explore ${products.length} raised printed geological maps of Zimbabwe. Order a physical A3 edition by area or bulletin. Kwekwe B20 from US$${flagship.priceUsd.toFixed(2)}.`} schemas={[itemListSchema(highlights), faqSchema()]} />
    <main>
      <ReliefHero product={flagship} />
      <ReliefFeatureStrip count={products.length} format={flagship.size} />
      <div className="container home-flow">
        <Highlights />
        <ReliefStudies product={flagship} />
        <Collections />
        <section className="signature">
          <div><h2>Zimbabwe.<br /><em>Raised in relief.</em></h2>
            <p>Historical geological references.<br />Physical craftsmanship.<br />A connection to the ground.</p>
            <Link href="/contact" className="zmi-button zmi-button-primary">Discover How It’s Made</Link>
          </div>
          <figure><Study name="gemini-02" /><figcaption>Display concept · frame and accessories illustrative</figcaption></figure>
        </section>
        <section aria-labelledby="uses-title">
          <p className="zmi-eyebrow" id="uses-title">At work and at home</p>
          <div className="use-grid">{spaces.map(([name, text, photo, href]) =>
            <Link key={name} href={href}><figure><Study name={photo} /></figure><h3>{name}</h3><p>{text}</p></Link>)}
          </div>
          <p className="image-note">Illustrative settings and format concepts.</p>
        </section>
        <Provenance />
      </div>
      <section className="ordering" id="ordering"><div className="container">
        <p className="zmi-eyebrow">How to order</p><h2>Your ground. Made tangible.</h2>
        <ol className="order-steps">{orderSteps.map(([icon, label, detail]) => <li key={label}><Mark name={icon} size={30} /><h3>{label}</h3><p>{detail}</p></li>)}</ol>
        <Link className="zmi-text-link" href="/checkout">Prepare an order request</Link>
      </div></section>
      <div className="container home-close"><ReliefFaq />
        <section className="closing"><Study name="catalogue-13" decorative />
          <div><h2>The ground you know.<br /><em>In a new dimension.</em></h2>
            <div className="zmi-actions"><Link className="zmi-button zmi-button-primary" href="/shop">Find Your Map</Link><Link className="zmi-text-link" href="/checkout">Request Your Area</Link></div>
          </div><span className="image-note">Illustrative detail</span>
        </section>
      </div>
    </main>
  </ReliefLayout>;
}
