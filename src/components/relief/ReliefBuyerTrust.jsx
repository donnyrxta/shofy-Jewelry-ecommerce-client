import Link from "next/link";
import { mapTrustFor } from "@/data/catalog/map-trust";
import styles from "./ReliefBuyerTrust.module.css";

export default function ReliefBuyerTrust({ product }) {
  const facts = mapTrustFor(product);
  return <section className={styles.panel} aria-labelledby="buyer-confidence-title">
    <div>
      <p className="zmi-eyebrow">First-time buyer guide</p>
      <h2 id="buyer-confidence-title">Before you order {facts.subject}.</h2>
      <p>Keep the {facts.bulletin} reference with your enquiry. Ask to see the proposed source artwork and raised detail. Check the crop, dimensions, colour, finish and expected delivery date with ZMI before you pay.</p>
      <p className="fine">{product.disclaimer}</p>
      <div className="zmi-actions"><a className="zmi-text-link" href={facts.asset} download>Download reference card</a><Link className="zmi-text-link" href="/corporate">Corporate enquiry</Link></div>
    </div>
    <a href={facts.asset} target="_blank" rel="noopener noreferrer"><img src={facts.asset} alt={facts.alt} width="1200" height="800" loading="lazy" /></a>
  </section>;
}
