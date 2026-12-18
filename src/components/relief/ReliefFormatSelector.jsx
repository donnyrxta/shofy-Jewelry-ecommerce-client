import Link from "next/link";
import { useState } from "react";
import { formatOptionsForProduct, formatEnquiry } from "@/data/catalog/format-options";
import { campaignWhatsAppMessage } from "@/data/catalog/campaign-offer";
import { MessagingLink } from "./Campaign";
import { useCart } from "./CartContext";
import styles from "./ReliefFormatSelector.module.css";

export function FormatGuide({ shop = false }) {
  return <section className={styles.guide} id="formats" aria-labelledby="format-heading">
    <div className={styles.heading}>
      <div><p className="zmi-eyebrow">Formats and pricing</p><h2 id="format-heading">Choose your format.</h2></div>
      <p>Every catalogue map starts with the A3 Section. The Slab and Plate are available for enquiry only. We’ll check specifications and confirm your total, including delivery, before payment.</p>
    </div>
    <div className={styles.comparison}>
      {formatOptionsForProduct().map(format => <article key={format.id} className={format.recommended ? styles.recommended : undefined}>
        <span>{format.recommended ? "Recommended · A3" : "Enquiry only"}</span>
        <h3>{format.name}</h3>
        <strong>{!format.orderable && <small>Guide price </small>}{format.priceLabel}</strong>
        <p>{format.description}</p>
        {format.orderable
          ? <Link className="zmi-button zmi-button-primary" href={shop ? "#editions" : "/shop"}>Find Your Map</Link>
          : <MessagingLink className="zmi-text-link" message={formatEnquiry(format)}>{format.actionLabel}</MessagingLink>}
      </article>)}
    </div>
  </section>;
}

export default function ReliefFormatSelector({ product }) {
  const formats = formatOptionsForProduct(product);
  const [formatId, choose] = useState("section");
  const { add } = useCart();
  const current = formats.find(item => item.id === formatId);
  const isStandard = current.id === "section";
  return <>
    <fieldset className={styles.choices}>
      <legend>Choose a format</legend>
      {formats.map(item =>
        <label key={item.id} className={item.id === formatId ? styles.selected : undefined}>
          <input type="radio" name="format" value={item.id} checked={item.id === formatId} onChange={() => choose(item.id)} />
          <span><b>{item.name}</b><small>{item.detail}</small></span>
          <span className={styles.money}><small>{item.recommended ? "Recommended" : "Guide · Enquiry only"}</small>
            <strong className={item.recommended ? "zmi-detail-price" : undefined}>{item.priceLabel}</strong>
          </span>
        </label>
      )}
    </fieldset>
    <p className="fine" aria-live="polite">{isStandard
      ? "A3 · Made to order. Delivery quoted separately."
      : current.description + " ZMI will confirm feasibility and price."}</p>
    <div className="zmi-detail-actions">
      <MessagingLink className="zmi-button zmi-button-primary" product={product} data-campaign-whatsapp
        message={isStandard ? campaignWhatsAppMessage(product) : formatEnquiry(current, product)}>
        {current.actionLabel}
      </MessagingLink>
      {current.orderable &&
        <button className="zmi-button zmi-button-secondary" data-add-product type="button"
          onClick={() => add({ ...product, selectedFormat: current.id, selectedFormatName: current.name })}>Add to order basket</button>}
    </div>
  </>;
}
