const fields = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_term", "utm_content"];
const key = "01gold_utm";
let fallback = "";

export function attribution(search = "", storage) {
  const params = new URLSearchParams(search);
  const campaign = fields.flatMap(field => {
    const value = params.get(field)?.replace(/[\u0000-\u001f\u007f&=]/g, " ").trim().slice(0, 60);
    return value ? [field + "=" + value] : [];
  }).join(" & ");
  if (campaign) {
    fallback = campaign;
    try { storage?.setItem(key, campaign); } catch { /* Session storage is optional. */ }
    return campaign;
  }
  try { return storage?.getItem(key) || fallback || "direct"; }
  catch { return fallback || "direct"; }
}

export function currentAttribution() {
  if (typeof window === "undefined") return "direct";
  try { return attribution(window.location.search, window.sessionStorage); }
  catch { return attribution(window.location.search); }
}

export function messageWithCampaign(message, utm) {
  return utm && utm !== "direct" ? message + "\nAttribution: " + utm : message;
}
