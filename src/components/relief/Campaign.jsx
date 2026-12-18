import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/router";
import { WHATSAPP_NUMBER } from "@/data/catalog/campaign-offer";
import { currentAttribution, messageWithCampaign } from "@/data/catalog/attribution";
import { permitted, setConsent, track } from "@/data/catalog/tracking";

function view(product, query) {
  track("PageView");
  if (product) track("ViewContent", product);
  if (query) track("Search");
}

export default function Campaign({ product }) {
  const { isReady, asPath, query } = useRouter();
  const last = useRef("");
  useEffect(() => {
    if (!isReady) return;
    const path = asPath.split("#")[0];
    if (last.current === path) return;
    currentAttribution();
    last.current = path;
    view(product, query.q);
  }, [isReady, asPath, query.q, product]);
  return null;
}

export function MessagingLink({ message = "Hello ZMI. I have a question about the raised geological maps.", product, children, ...props }) {
  const [campaign, update] = useState("direct");
  const { asPath } = useRouter();
  useEffect(() => { update(currentAttribution()); }, [asPath]);
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageWithCampaign(message, campaign))}`;
  return <a {...props} href={href} onClick={() => track("Contact", product)}>{children}</a>;
}

export function TrackingPreferences() {
  const modal = useRef(null);
  const [status, setStatus] = useState("");
  const choose = value => {
    const wasEnabled = permitted();
    const enabled = setConsent(value);
    if (enabled && !wasEnabled) track("PageView");
    setStatus(enabled ? "Optional measurement enabled." : "Optional measurement is off.");
  };
  return <>
    <button type="button" className="preference-link" onClick={() => {
      setStatus(permitted() ? "Optional measurement enabled." : "Optional measurement is off.");
      modal.current.showModal();
    }}>Privacy settings</button>
    <dialog className="preferences" ref={modal} aria-labelledby="privacy-heading">
      <h2 id="privacy-heading">Privacy settings</h2>
      <p>Your basket is stored on this device. The shop keeps your draft request and campaign labels for this session. You can review the labels in your WhatsApp message before sending.</p>
      <p>On the official shop, you can allow Meta Pixel to measure page and product views, searches, basket additions and WhatsApp clicks. This is optional. Preview sites keep measurement off.</p>
      <p role="status">{status}</p>
      <div className="zmi-actions">
        <button className="zmi-button zmi-button-secondary" type="button" onClick={() => choose(false)}>Decline</button>
        <button className="zmi-button zmi-button-secondary" type="button" onClick={() => choose(true)}>Allow measurement</button>
        <button className="zmi-text-link" type="button" onClick={() => modal.current.close()}>Close</button>
      </div>
    </dialog>
  </>;
}
