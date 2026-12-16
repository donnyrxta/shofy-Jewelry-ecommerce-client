import Link from "next/link";
import { mapTrustFor } from "@/data/catalog/map-trust";
import styles from "./ReliefBuyerTrust.module.css";

export default function ReliefBuyerTrust({ product }) {
  const facts = product ? mapTrustFor(product) : null;
  return <section className={styles.panel} aria-labelledby="buyer-confidence-title">
    <div className={styles.copy}>
      <p className="zmi-eyebrow">First-time buyer guide</p>
      <h2 id="buyer-confidence-title">{facts ? `Before you order ${facts.subject} (${facts.bulletin})` : "Know what you are ordering."}</h2>
      <p>{facts ? facts.answer : "Our catalogue identifies physical raised printed geological maps by their area and bulletin. The A3 format is made to order, with the final product and payment details confirmed directly."}</p>
      <ol className={styles.steps}>
        <li><strong>Identify the reference.</strong> {facts ? `Use ${facts.bulletin} and the named area when requesting the map.` : "Choose the area and bulletin reference."}</li>
        <li><strong>Confirm the physical object.</strong> Ask for the proposed crop, relief geometry, colour and finish. Public product imagery is illustrative, not a finished-print photograph or map-accurate render.</li>
        <li><strong>Confirm the full cost.</strong> Ask for the total price, delivery arrangements and expected production timing before payment.</li>
        <li><strong>Use the official order route.</strong> The shop does not charge automatically. ZMI confirms your request on WhatsApp and issues a manual Linkwa payment link.</li>
      </ol>
      <div className={styles.links}>
        {facts && <Link href={`/sources/${facts.bulletin.toLowerCase()}`}>View bulletin reference ↗</Link>}
        <Link href="/contact">Production and provenance ↗</Link>
        <a href="https://wa.me/27660085136">Ask ZMI a question ↗</a>
      </div>
    </div>
    {facts && <figure className={styles.card}>
      <img src={facts.asset} alt={facts.alt} width="1200" height="800" loading="lazy" />
      <figcaption>Save this listing reference for your enquiry. It is a product fact card, not a geological certificate or a terrain render.</figcaption>
      <a className="zmi-button zmi-button-secondary" href={facts.asset} download>Download reference card</a>
    </figure>}
  </section>;
}
