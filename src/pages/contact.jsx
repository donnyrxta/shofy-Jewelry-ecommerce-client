import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefFaq from "@/components/relief/ReliefFaq";
import ReliefStudies from "@/components/relief/ReliefStudies";
import { MessagingLink } from "@/components/relief/Campaign";
import { flagship } from "@/data/catalog/discovery";
import { faqSchema } from "@/data/catalog/seo-content";

export default function ContactPage() {
  return <ReliefLayout>
    <SEO pageTitle="How a ZMI Geological Relief Map Is Made | Zimbabwe" description="Check the bulletin, source artwork and physical relief for an A3 map. Learn what to confirm with Zimbabwe Mining Intelligence before ordering." canonicalPath="/contact" schemas={[faqSchema()]} />
    <main className="zmi-page"><div className="container process-flow">
      <section id="provenance" className="brief">
        <p className="zmi-eyebrow">How it’s made</p><h1>From bulletin to raised map.</h1>
        <div className="order-steps">
          <article><h3>Identify the reference</h3><p>Start with the named area and bulletin. For example, the Kwekwe Gold Belt edition uses <Link href="/sources/b20">Bulletin B20</Link>. ZMI checks the source artwork for the area you request.</p></article>
          <article><h3>Agree on the relief</h3><p>Confirm the approved artwork, crop, tactile relief, orientation and finish for your map. A3 is the nominal sheet size. Ask to see evidence of the proposed detail.</p></article>
          <article><h3>Make to order</h3><p>Agree on the total, timing and delivery arrangements with ZMI. Payment is by a manually issued Linkwa link. Each physical map is produced to the agreed specification.</p></article>
        </div>
      </section>
      <ReliefStudies product={flagship} />
      <section className="custom-panel" id="custom-area"><div><h2>Looking beyond the catalogue?</h2><p>Send the nearest town or optional coordinates for a source and production check.</p></div>
        <Link className="zmi-button zmi-button-primary" href="/checkout">Request Your Area</Link>
      </section>
      <ReliefFaq />
      <section id="limits" className="custom-panel"><div><h2>Technical limits</h2><p>A relief map is a physical display piece. It does not establish ownership, boundaries, grade, resources, reserves or investment returns. It cannot replace fieldwork, assays, a geological report or professional review.</p></div>
        <MessagingLink className="zmi-button zmi-button-primary">Ask ZMI on WhatsApp</MessagingLink>
      </section>
    </div></main>
  </ReliefLayout>;
}
