import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";

export default function ContactPage() {
  return <ReliefLayout><SEO pageTitle="How it is made" /><main className="zmi-page"><div className="container"><p className="zmi-eyebrow">01GOLD / HOW IT IS MADE</p><h1>From sheet to raised object.</h1><p className="zmi-section-lede">Each map begins with a source-backed geological sheet. The mapped face is prepared for presentation as a relief-map object, with product imagery labelled according to what has actually been produced.</p><div className="zmi-detail-section"><h2>Want your own area raised?</h2><p>Send the nearest town, area or optional coordinates through a structured request. We will confirm whether the map can be prepared and what details are needed before a payment link is issued.</p><Link className="zmi-button zmi-button-primary" href="/checkout">REQUEST AN AREA ↗</Link></div><div className="zmi-detail-section"><h2>What the map does not prove.</h2><p>This service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.</p></div></div></main></ReliefLayout>;
}
