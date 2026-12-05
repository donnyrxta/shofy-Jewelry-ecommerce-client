import Link from "next/link";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { useCart } from "@/components/relief/CartContext";

export default function CartPage() {
  const { items, remove, update, subtotal } = useCart();
  return <ReliefLayout><SEO pageTitle="Order request basket" /><main className="zmi-page"><div className="container"><p className="zmi-eyebrow">01GOLD / ORDER REQUEST</p><h1>Your relief map basket.</h1>{items.length === 0 ? <p className="zmi-section-lede">Your order request basket is empty. <Link href="/shop">Explore relief maps ↗</Link></p> : <div className="zmi-cart-list">{items.map((item) => <div className="zmi-cart-row" key={item._id}><img src={item.img} alt="" /><div><h2>{item.title}</h2><p>{item.priceUsd ? `From US$400 · ${item.size}` : `Price to confirm · ${item.size}`}</p></div><label>Quantity<select value={item.orderQuantity} onChange={(e) => update(item._id, Number(e.target.value))}>{Array.from({length:10},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select></label><button onClick={() => remove(item._id)}>Remove</button></div>)}<div className="zmi-cart-summary"><span>Displayed subtotal {items.some((item) => !Number.isFinite(item.priceUsd)) ? "(priced items only)" : ""}</span><strong>US${subtotal.toLocaleString()}</strong><Link className="zmi-button zmi-button-primary" href="/checkout">CONTINUE TO ORDER DETAILS</Link></div></div>}</div></main></ReliefLayout>;
}
