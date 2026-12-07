import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";

const questions = [
  ["Is this a geological report?", "No. The shop presents physical relief-map objects based on archived map sources. It does not supply a geological report or professional opinion."],
  ["Is the image a finished print or a source sheet?", "Each listing identifies the image. Current catalogue visuals are archived source sheets, not photographs of finished prints or map-accurate relief renders."],
  ["How do I pay?", "Send an order request first. Zimbabwe Mining Intelligence confirms the details and then sends a Linkwa payment link manually. Nothing is charged on this site."],
  ["Can I order my own area?", "Yes. Send the nearest town, claim area or optional coordinates through the order-request form for a source and production check."],
  ["What does the relief show?", "The selected map area as a physical raised-relief object, with terrain and geological surface treatment confirmed during ordering."],
  ["What does it not prove?", "It does not establish title, grade, resources or reserves, and it does not replace fieldwork, assays or qualified professional review."],
];

export default function ContactPage() {
  return <ReliefLayout><SEO pageTitle="How it is made" /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">ZMI Relief Maps / The process</p><h1>From field sheet to raised object.</h1><p className="zmi-section-lede">Source, image status and payment are stated plainly, so you know what you are requesting before you commit.</p></div>
    <section className="zmi-process-section" id="provenance"><p className="zmi-eyebrow">Source and production</p><div className="zmi-process-grid"><div><span>01</span><h2>Start with the sheet.</h2><p>Each listed area is tied to an archived geological map source and its recorded source-sheet details.</p></div><div><span>02</span><h2>Confirm the object.</h2><p>The final crop, terrain treatment, A3 production details and finish are confirmed for the request.</p></div><div><span>03</span><h2>Print after payment.</h2><p>A structured WhatsApp request starts the conversation. A manual Linkwa payment link follows confirmation.</p></div></div></section>
    <section className="zmi-custom-panel" id="custom-area"><div><p className="zmi-eyebrow">Custom areas</p><h2>Want your own area raised?</h2><p>Send the nearest town, claim area or coordinates. We will confirm whether the map can be prepared and what is needed before a payment link is issued.</p></div><Link className="zmi-button zmi-button-primary" href="/checkout">Request your area</Link></section>
    <section className="zmi-faq" id="questions"><p className="zmi-eyebrow">Questions</p><h2>Before you request a map.</h2><div>{questions.map(([question, answer]) => <section key={question}><h3>{question}</h3><p>{answer}</p></section>)}</div></section>
    <section className="zmi-contact-direct" id="limits"><p className="zmi-eyebrow">Technical limits</p><h2>Decision support, not a professional opinion.</h2><p>This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.</p><a className="zmi-button zmi-button-secondary" href="https://wa.me/27660085136">Ask a question on WhatsApp</a></section>
  </div></main></ReliefLayout>;
}
