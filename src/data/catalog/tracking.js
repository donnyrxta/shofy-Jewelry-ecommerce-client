// Only browser intent events belong here. Paid and qualified outcomes require
// independent confirmation by ZMI and are prepared outside the storefront.
const pixel = "2980680252307525";
const allowed = new Set(["PageView", "ViewContent", "Search", "AddToCart", "Contact"]);
const consentKey = "zmi_marketing_consent";
const production = () => typeof window !== "undefined" && window.location.hostname === "shop.miningintelligence.co.zw";

export function permitted() {
  if (!production() || navigator.globalPrivacyControl === true) return false;
  try { return localStorage.getItem(consentKey) === "granted"; }
  catch { return false; }
}

export function setConsent(grant) {
  try { localStorage.setItem(consentKey, grant ? "granted" : "denied"); }
  catch { return false; }
  if (production() && window.fbq) window.fbq("consent", permitted() ? "grant" : "revoke");
  return permitted();
}

export function track(name, product) {
  if (!allowed.has(name) || !permitted()) return;
  // Do not send the checkout form, raw search strings or WhatsApp message.
  if (!window.fbq) {
    const queue = function (...args) {
      if (queue.callMethod) queue.callMethod(...args);
      else queue.queue.push(args);
    };
    queue.queue = [];
    queue.push = queue;
    queue.loaded = true;
    queue.version = "2.0";
    window.fbq = window._fbq = queue;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    queue("set", "autoConfig", false, pixel);
    queue("init", pixel);
  }
  const data = product ? { content_ids: [product._id + "-A3"], content_type: "product" } : {};
  if (name === "Contact") data.channel = "WhatsApp";
  window.fbq("track", name, data);
}
