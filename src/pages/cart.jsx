import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { useCart } from "@/components/relief/CartContext";

export default function CartPage() {
  const { items, remove, update, subtotal } = useCart();
  return <ReliefLayout><SEO pageTitle="ZMI Relief Maps Order Request Basket | ZMI" description="Review selected ZMI geological relief map areas before sending an order request." canonicalPath="/cart" noIndex /><main className="zmi-page"><div className="container">
    <div className="zmi-page-heading"><p className="zmi-eyebrow">ZMI Relief Maps / Order request</p><h1>Your raised-map request.</h1><p className="zmi-section-lede">Review each source subject, bulletin, A3 format and quantity. Final crop, raised geometry, finish, price and delivery are confirmed before payment.</p></div>
    {items.length === 0 ? <div className="zmi-empty-state"><h2>Your basket is empty.</h2><p>Choose a listed relief map, or send a custom area for confirmation.</p><div className="zmi-actions"><Link className="zmi-button zmi-button-primary" href="/shop">Choose a relief map</Link><Link className="zmi-button zmi-button-secondary" href="/checkout">Request your area</Link></div></div> : <>
      <div className="zmi-cart-list">{items.map((item) => <article className="zmi-cart-row" key={item._id}><img src={item.img} alt={`${item.title} illustrative mockup`} /><div><p className="zmi-card-kicker">{item.selectedFormatName || "The Section"} · {item.bulletinId} · A3</p><h2><Link href={`/products/${item.slug}`}>{item.displayTitle || item.title}</Link></h2><p>{Number.isFinite(item.priceUsd) ? `A3 · From US$${item.priceUsd.toFixed(2)} each` : "A3 · Price confirmed after request"}</p></div><label>Quantity<select aria-label={`Quantity for ${item.title}`} value={item.orderQuantity} onChange={(event) => update(item._id, Number(event.target.value))}>{Array.from({ length: 10 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}</option>)}</select></label><strong>{Number.isFinite(item.priceUsd) ? `US$${item.priceUsd * item.orderQuantity}` : "On request"}</strong><button className="zmi-text-button" type="button" onClick={() => remove(item._id)}>Remove</button></article>)}</div>
      <div className="zmi-cart-summary"><div><span>Priced items subtotal</span><strong>US${subtotal.toLocaleString()}</strong><small>Final map, production and delivery details are confirmed manually.</small></div><Link className="zmi-button zmi-button-primary" href="/checkout">Continue to order details</Link></div>
    </>}
  </div></main></ReliefLayout>;
}
