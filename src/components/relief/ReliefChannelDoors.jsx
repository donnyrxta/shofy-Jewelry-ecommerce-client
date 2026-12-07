import Link from "next/link";
import { channelOffers } from "@/data/catalog/channel-offers";

export default function ReliefChannelDoors({ product }) {
  return <section className="zmi-channel-doors" aria-labelledby="channel-doors-title">
    <div className="zmi-section-heading"><div><p className="zmi-eyebrow">One ground, three doors</p><h2 id="channel-doors-title">Choose how you want to approach it.</h2></div><p className="zmi-section-lede">The product identity stays the same. The route changes for a web order request, a local WhatsApp conversation, or a corporate enquiry.</p></div>
    <div className="zmi-channel-grid">{channelOffers(product).map((offer) => <article key={offer.id} className={`zmi-channel-card zmi-channel-card--${offer.id}`}><p className="zmi-eyebrow">{offer.label}</p><h3>{offer.title}</h3><p>{offer.detail}</p>{offer.href.startsWith("http") ? <a className="zmi-button zmi-button-secondary" href={offer.href}>{offer.cta} <span aria-hidden="true">↗</span></a> : <Link className="zmi-button zmi-button-secondary" href={offer.href}>{offer.cta} <span aria-hidden="true">↗</span></Link>}</article>)}</div>
  </section>;
}
