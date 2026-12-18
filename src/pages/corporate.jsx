import { FormatGuide } from "@/components/relief/ReliefFormatSelector";
import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { Study } from "@/components/relief/ReliefStudies";
import { MessagingLink } from "@/components/relief/Campaign";
import { A3_START_USD, usd } from "@/data/catalog/pricing";
import { flagship, priceLabel } from "@/data/catalog/discovery";

export default function CorporatePage() {
  return <ReliefLayout>
    <SEO pageTitle="Corporate Geological Relief Maps of Zimbabwe | ZMI" description="Request physical A3 relief maps for a mine office, consultancy or boardroom. Specify the bulletin, quantity, delivery city and procurement requirements." canonicalPath="/corporate" />
    <main className="zmi-page"><div className="container">
      <section className="corporate-intro">
        <div><p className="zmi-eyebrow">Corporate relief maps</p>
          <h1>Bring the ground into the boardroom.</h1>
          <p className="lede">Give your team a physical reference for the places you discuss. A3 maps start at <strong>{usd(A3_START_USD)} each</strong>, excluding delivery.</p>
          <div className="zmi-actions">
            <MessagingLink className="zmi-button zmi-button-ink" message={`Hello ZMI. I would like a corporate quotation for A3 raised geological maps starting at ${usd(A3_START_USD)} each. Please confirm the source, quantity, specifications, procurement options and delivery.`}>Request a corporate quote</MessagingLink>
            <Link href="/shop" className="zmi-text-link">Explore Maps</Link>
          </div>
        </div>
        <figure><Study name="gemini-01" eager /><figcaption>Display concept · Final format and finish to be confirmed</figcaption></figure>
      </section>
      <section className="brief">
        <p className="zmi-eyebrow">Your enquiry</p><h2>What to include in your brief.</h2>
        <div className="order-steps">
          <article><h3>Area and bulletin</h3><p>Share a name, bulletin reference or nearest town. We check the source artwork and crop for the location.</p></article>
          <article><h3>Quantity and setting</h3><p>Tell us how many maps you need and where they will be displayed. We’ll confirm the physical specifications.</p></article>
          <article><h3>Procurement</h3><p>Include your contact, delivery city, target date and invoice or purchase order requirements. We’ll confirm timing and cost before payment.</p></article>
        </div>
      </section>
      <FormatGuide />
      <div className="custom-panel"><div><h2>{flagship.copy.sourceSubject} · {flagship.bulletinId}</h2><p>A3 raised relief · {priceLabel(flagship)}, excluding delivery.</p></div>
        <Link className="zmi-button zmi-button-primary" href={`/products/${flagship.slug}`}>View the edition</Link>
      </div>
    </div></main>
  </ReliefLayout>;
}
