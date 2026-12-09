import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import ReliefFaq from "@/components/relief/ReliefFaq";
import { faqSchema } from "@/data/catalog/seo-content";

const questions = [
  ["Is this a geological report?", "No. The shop lists made-to-order relief-map products. It does not supply a geological report or professional opinion."],
  ["Is the image a finished print?", "No. The catalogue uses reusable illustrative mockups to show the physical format and finish direction. They are not photographs of completed prints or map-accurate terrain."],
  ["How do I pay?", "Send an order request first. Zimbabwe Mining Intelligence confirms the details and then sends a Linkwa payment link manually. Nothing is charged on this site."],
  ["Can I order my own area?", "Yes. Send the nearest town, claim area or optional coordinates through the order-request form for a source and production check."],
  ["What detail does the raised print show?", "It gives source-linked surface detail and geological treatment a raised, tactile A3 form. The area and bulletin identify the reference; the final crop and relief geometry are confirmed during ordering."],
  ["What does it not prove?", "It does not establish title, grade, resources or reserves, and it does not replace fieldwork, assays or qualified professional review."],
];

export default function ContactPage() {
  return <ReliefLayout><SEO pageTitle="How Raised Printed Geological Maps Are Made | ZMI" description="See how Zimbabwean map areas and bulletin references become tactile A3 raised printed geological maps, with source detail, mockup status and ordering limits explained." canonicalPath="/contact" schemas={[faqSchema(questions.map(([question, answer]) => ({ question, answer })))]} /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">ZMI Relief Maps / The process</p><h1>From source reference to raised printed map.</h1><p className="zmi-section-lede">Choose the ground by area and bulletin, then confirm the crop, tactile relief and finish. Map detail, mockup status and payment are stated plainly before you commit.</p></div>
    <section className="zmi-process-section" id="provenance"><p className="zmi-eyebrow">Map area and production</p><div className="zmi-process-grid"><div><span>01</span><h2>Choose the map and bulletin.</h2><p>Each listing names its source subject, area and bulletin reference. Archive source files remain private.</p></div><div><span>02</span><h2>Confirm the raised detail.</h2><p>The final crop, terrain treatment, A3 relief geometry and finish are confirmed for your request.</p></div><div><span>03</span><h2>Confirm, then pay.</h2><p>Send a structured WhatsApp request. A manual Linkwa payment link follows map, production and delivery confirmation; nothing is charged here.</p></div></div></section>
    <section className="zmi-custom-panel" id="custom-area"><div><p className="zmi-eyebrow">Custom areas</p><h2>Want your own ground in raised print?</h2><p>Send the nearest town, claim area or coordinates. We will check the source, explain the available map detail and confirm production before a payment link is issued.</p></div><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></section>
    <ReliefFaq faqs={questions.map(([question, answer]) => ({ question, answer }))} />
    <section className="zmi-contact-direct" id="limits"><p className="zmi-eyebrow">Technical limits</p><h2>Decision support, not a professional opinion.</h2><p>This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.</p><a className="zmi-button zmi-button-secondary" href="https://wa.me/27660085136">Ask a question on WhatsApp</a></section>
  </div></main></ReliefLayout>;
}
