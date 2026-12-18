import { track } from "@/data/catalog/tracking";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import SEO from "@/components/seo";
import ReliefLayout from "@/components/relief/ReliefLayout";
import { useCart } from "@/components/relief/CartContext";

export default function OrderRequestSentPage() {
  const router = useRouter();
  const { clear } = useCart();
  const [request, setRequest] = useState(null);
  const message = request?.message || "";
  const [copyStatus, setCopyStatus] = useState("");
  const reference = typeof router.query.ref === "string" ? router.query.ref : "";

  useEffect(() => {
    try {
      const saved = JSON.parse(window.sessionStorage.getItem("zmi_order_request") || "null");
      if (saved?.message && saved.reference === reference) setRequest(saved);
      else setRequest(null);
    } catch { setRequest(null); }
  }, [reference]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopyStatus("Order request copied.");
    } catch {
      const textarea = document.querySelector("[data-order-fallback]");
      textarea?.focus();
      textarea?.select();
      setCopyStatus("Select and copy the order request text.");
    }
  };

  const done = () => {
    clear();
    try { window.sessionStorage.removeItem("zmi_order_request"); } catch { /* Storage unavailable. */ }
    router.push("/shop");
  };

  return <ReliefLayout><SEO pageTitle="Order Request Prepared | ZMI Relief Maps" description="Your ZMI Relief Maps order request is ready for WhatsApp confirmation. Nothing has been charged." canonicalPath="/order-request-sent" noIndex /><main className="zmi-page zmi-sent-page"><div className="container"><div className="zmi-sent-card"><p className="zmi-eyebrow">Order request / {reference || "Ready"}</p><h1>Send your map request.</h1><p className="zmi-section-lede">Your request {reference} is prepared, but it reaches us only when you open WhatsApp and press Send. We will then confirm the map, raised geometry, production and delivery before sending a manual Linkwa payment link. <strong>Nothing has been charged.</strong></p>
    {request?.copyRequired && <p role="status">This request is too long for a WhatsApp link. Copy the complete text, open WhatsApp and paste it into the chat.</p>}
    {request?.shortened && <p role="status">The link contains shortened notes. Copy the complete request below to include your full notes.</p>}
    {message ? <><label className="zmi-fallback-label" htmlFor="order-fallback">Copyable order request</label><textarea id="order-fallback" data-order-fallback className="zmi-order-result" readOnly value={message} onFocus={(event) => event.target.select()} /><div className="zmi-actions"><button className="zmi-button zmi-button-secondary" data-copy-order type="button" onClick={copy}>Copy request</button><a className="zmi-button zmi-button-primary" onClick={() => track("Contact")} href={`https://wa.me/27660085136${request.copyRequired || request.shortened ? "" : "?text=" + encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Open WhatsApp and send</a></div>{copyStatus && <p role="status">{copyStatus}</p>}</> : <p>Your copyable request is not available in this browser session. You can still return to the catalogue or contact us directly.</p>}
    <div className="zmi-sent-next"><p>Done with this request?</p><button className="zmi-button zmi-button-primary" data-order-done type="button" onClick={done}>Done — return to maps</button></div>
    <Link className="zmi-text-link" href="/checkout">Edit order details</Link>
  </div></div></main></ReliefLayout>;
}
