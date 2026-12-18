import { currentAttribution } from "@/data/catalog/attribution";
import { track } from "@/data/catalog/tracking";
import { usd } from "@/data/catalog/discovery";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/router";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { useCart } from "@/components/relief/CartContext";
import { prepareWhatsAppOrder, orderReference, validateOrder } from "@/data/catalog/order-request";

const initialForm = { name: "", whatsapp: "", email: "", deliveryLocation: "", customArea: "", coordinates: "", notes: "", manualPaymentAccepted: false, disclaimerAccepted: false };
const fields = [
  ["name", "Name", "text", "name"],
  ["whatsapp", "WhatsApp number", "tel", "tel"],
  ["email", "Email (optional)", "email", "email"],
  ["deliveryLocation", "Delivery city and country", "text", "address-level2"],
];

export default function CheckoutPage() {
  const { items, pricedItems, subtotal } = useCart();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [manual, setManual] = useState(null);
  const router = useRouter();
  const set = (key, value) => {
    setManual(null);
    setForm(current => ({ ...current, [key]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = validateOrder(form, items);
    setErrors(nextErrors);
    const keys = Object.keys(nextErrors);
    if (keys.length) {
      document.getElementById(keys[0])?.focus();
      return;
    }
    const reference = orderReference();
    const payload = { ...form, items, reference, utm: currentAttribution() };
    const request = { ...prepareWhatsAppOrder(payload), reference };
    try { window.sessionStorage.setItem("zmi_order_request", JSON.stringify(request)); }
    catch {
      setManual(request);
      return;
    }
    if (!request.copyRequired) {
      track("Contact");
      window.open(request.url, "_blank", "noopener,noreferrer");
    }
    router.push(`/order-request-sent?ref=${encodeURIComponent(reference)}`);
  };

  const fieldProps = (key) => ({ id: key, name: key, value: form[key], onChange: (event) => set(key, event.target.value), "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${key}-error` : undefined });

  return <ReliefLayout><SEO pageTitle="Request a ZMI Relief Map | ZMI" description="Send a structured order request for a ZMI geological relief map. Details are confirmed on WhatsApp before a manual Linkwa payment link is sent." canonicalPath="/checkout" noIndex /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">ZMI Relief Maps / Order details</p><h1>Request your raised geological map.</h1><p className="zmi-section-lede">Choose the ground, send your delivery details, then confirm the final print on WhatsApp. We check the map, raised geometry, production and delivery before sending a manual Linkwa payment link. <strong>Nothing is charged on this page.</strong></p></div>
    <div className="zmi-checkout-grid"><form className="zmi-order-form" onSubmit={submit} noValidate>
      <section className="zmi-form-section" aria-labelledby="contact-details-title"><h2 id="contact-details-title">Your details</h2><div className="zmi-form-grid">{fields.map(([key, label, type, autoComplete]) => <label key={key} htmlFor={key}>{label}<input {...fieldProps(key)} type={type} autoComplete={autoComplete} />{errors[key] && <small id={`${key}-error`} className="zmi-field-error">{errors[key]}</small>}</label>)}</div></section>
      <section className="zmi-form-section" aria-labelledby="custom-area-title"><h2 id="custom-area-title">Your own ground <span>{items.length ? "(optional)" : "(required for an empty basket)"}</span></h2><p>Send the nearest town, claim area or coordinates for a source and raised-detail production check.</p><div className="zmi-form-grid"><label htmlFor="customArea">Area or nearest town<input {...fieldProps("customArea")} type="text" placeholder="e.g. Battlefields" />{errors.customArea && <small id="customArea-error" className="zmi-field-error">{errors.customArea}</small>}</label><label htmlFor="coordinates">Coordinates (optional)<input {...fieldProps("coordinates")} type="text" inputMode="decimal" />{errors.coordinates && <small id="coordinates-error" className="zmi-field-error">{errors.coordinates}</small>}</label></div></section>
      <section className="zmi-form-section" aria-labelledby="notes-title"><h2 id="notes-title">Order notes</h2><label htmlFor="notes">Notes (optional)<textarea {...fieldProps("notes")} maxLength={500} />{errors.notes && <small id="notes-error" className="zmi-field-error">{errors.notes}</small>}<span className="zmi-character-count">{form.notes.length}/500</span></label></section>
      <div className="zmi-consents"><label className="zmi-consent" htmlFor="manualPaymentAccepted"><input id="manualPaymentAccepted" name="manualPaymentAccepted" type="checkbox" checked={form.manualPaymentAccepted} onChange={(event) => set("manualPaymentAccepted", event.target.checked)} aria-invalid={Boolean(errors.manualPaymentAccepted)} aria-describedby={errors.manualPaymentAccepted ? "manualPaymentAccepted-error" : undefined} /><span>I understand this is an order request, not an automatic payment. Zimbabwe Mining Intelligence will confirm the order details and send a Linkwa payment link manually.</span></label>{errors.manualPaymentAccepted && <small id="manualPaymentAccepted-error" className="zmi-field-error">{errors.manualPaymentAccepted}</small>}
        <label className="zmi-consent" htmlFor="disclaimerAccepted"><input id="disclaimerAccepted" name="disclaimerAccepted" type="checkbox" checked={form.disclaimerAccepted} onChange={(event) => set("disclaimerAccepted", event.target.checked)} aria-invalid={Boolean(errors.disclaimerAccepted)} aria-describedby={errors.disclaimerAccepted ? "disclaimerAccepted-error" : undefined} /><span>I understand this service does not establish title, grade, resources or reserves, and does not replace fieldwork, assays or qualified professional review.</span></label>{errors.disclaimerAccepted && <small id="disclaimerAccepted-error" className="zmi-field-error">{errors.disclaimerAccepted}</small>}</div>
      {Object.keys(errors).length > 0 && <p className="zmi-form-status" role="alert">Check the {Object.keys(errors).length} highlighted {Object.keys(errors).length === 1 ? "field" : "fields"}.</p>}
      <button className="zmi-button zmi-button-primary" type="submit">Prepare my request on WhatsApp</button><p className="zmi-form-note">Open WhatsApp and press Send. A copyable fallback appears on the confirmation screen. Nothing is charged.</p>
      {manual && <div role="status">
        <p>Copy this request before opening WhatsApp. Your browser could not save the draft.</p>
        <textarea aria-label="Complete request" readOnly value={manual.message} onFocus={event => event.target.select()} />
        <a className="zmi-text-link" href={manual.url} onClick={() => track("Contact")}>Open WhatsApp</a>
      </div>}
    </form>
    <aside className="zmi-checkout-summary"><p className="zmi-eyebrow">Request summary</p>{items.length ? <><div className="zmi-checkout-items">{items.map((item) => <div key={item._id}><img src={item.img} width="120" height="90" loading="lazy" alt="" /><p><strong>{item.title || item.displayTitle}</strong><span>{item.selectedFormatName || "The Section"} · {item.bulletinId} · A3 · Qty {item.orderQuantity}</span></p><b>{Number.isFinite(item.priceUsd) ? usd(item.priceUsd * item.orderQuantity) : "On request"}</b></div>)}</div><div className="zmi-checkout-total"><span>Priced items subtotal</span><strong>{pricedItems.length ? usd(subtotal) : "On request"}</strong></div></> : <div className="zmi-checkout-empty"><p>No listed maps in your basket.</p><p>Use the custom-area fields to start a request, or <Link href="/shop">choose a relief map</Link>.</p></div>}<div className="zmi-checkout-assurance"><p><strong>Manual confirmation</strong>Map, production and delivery details are checked before payment.</p><p><strong>No card details</strong>Payment follows through a Linkwa link sent manually.</p></div></aside>
    </div>
  </div></main></ReliefLayout>;
}
