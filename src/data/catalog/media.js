// Product identity assets are unique; format imagery is deliberately generic.
export const ZMI_HERO_MEDIA = "/products/media/zmi-hero.webp";
export const MEDIA_LIBRARY = ["/products/mockups/hard-rock-1200.webp","/products/mockups/coal-1200.webp","/products/mockups/mineral-1200.webp"];
export function mediaAssetsForRecord(record) {
  const slug = record.slug;
  const collection = record.collection || record.children;
  const subject = (record.name || record.title).replace(/\s+Relief Map$/i, "");
  const label = `${subject} (${record.bulletinId})`;
  const generic = collection === "Coalfields" ? MEDIA_LIBRARY[1] : collection === "Great Dyke and Chrome" ? MEDIA_LIBRARY[2] : MEDIA_LIBRARY[0];
  return [
    { url: `/products/identity/${slug}/cover.svg`, label: "Listing identity", kind: "identity", alt: `${label} catalogue identity, A3 raised print. No geographic terrain depicted.` },
    { url: generic, label: "Format mockup", kind: "illustrative", alt: "Generic illustrative raised-map format mockup; not a render of this area or a photograph of a finished print." },
    { url: `/products/identity/${slug}/format.svg`, label: "A3 size guide", kind: "format", alt: `${label} A3 nominal sheet size guide, 420 × 297 mm; final outer dimensions unconfirmed.` },
    { url: `/products/facts/${slug}.svg`, label: "Reference card", kind: "reference", alt: `${label} product reference card with bulletin, price status and order information.` },
  ];
}
export function mediaForRecord(record) { return mediaAssetsForRecord(record).map(item => item.url); }

// WebP size variants of supplied illustrations. Originals stay available for zoom.
export function studySrcSet(url, width) {
  if (!url.startsWith("/products/media/")) return undefined;
  const name = url.split("/").pop().replace(".webp", "");
  return [192, 640].map(w => `/products/media/responsive/${name}-${w}.webp ${w}w`)
    .concat(`${url} ${width}w`).join(", ");
}
