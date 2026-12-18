import { useState } from "react";
import styles from "./ReliefMapGallery.module.css";
import { ZMI_HERO_MEDIA, studySrcSet } from "@/data/catalog/media";
import Mark from "./Mark";

const extra = [
  { label: "Full format", url: "/products/media/concept-card.webp", kind: "full", alt: "Concept showing the whole relief format on a light surface.", width: 1024, height: 1024 },
  { label: "Relief detail", url: "/products/media/concept-macro.webp", kind: "detail", alt: "Illustration of raised map detail and a corner edge.", width: 800, height: 1200 },
  { label: "In hand", url: ZMI_HERO_MEDIA, kind: "context", alt: "A finger traces the relief in a concept view of the map.", width: 1120, height: 1400 },
];
const captions = {
  full: "Full format illustration. This is not a photograph of this edition or verified terrain.",
  detail: "Illustrative close-up. Confirm actual height, edge treatment and finish with ZMI.",
  context: "Illustration of the tactile format. This is not a measured scale or verified local terrain.",
  identity: "Catalogue cover. The symbol identifies the format only.",
  illustrative: "Shared format mockup. This pattern does not represent the named area.",
  format: "Nominal A3 sheet. Confirm orientation, crop and finished outer dimensions.",
  reference: "Edition reference for your enquiry. It has no certification function.",
};

export default function ReliefMapGallery({ product }) {
  const [identity, mockup, scale, card] = product.mediaAssets;
  const assets = [...extra, scale, identity, mockup, card];
  const [selected, setSelected] = useState(product.launchStatus === "flagship" ? 2 : 0);
  const active = assets[selected];
  return <div className={styles.gallery} data-map-gallery>
    <a className={styles.main} href={active.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${active.label} at full size in a new tab`}>
      <img key={active.url} src={active.url} srcSet={studySrcSet(active.url, active.width)} sizes="(max-width: 760px) 95vw, 50vw" alt={active.alt} width={active.width || 1200} height={active.height || (active.kind === "reference" ? 800 : 900)} className={styles[active.kind]} loading="eager" />
      <span><Mark name="zoom" size={18} /></span>
    </a>
    <div className={styles.tabs} role="group" aria-label="Product image views">{assets.map((asset, index) =>
      <button key={asset.url} type="button" aria-label={asset.label} title={asset.label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
        <img src={asset.url} srcSet={studySrcSet(asset.url, asset.width)} sizes="100px" alt="" width="100" height="78" loading="lazy" />
      </button>
    )}</div>
    <p className={styles.caption} aria-live="polite"><strong>{active.label}</strong> · {captions[active.kind]}</p>
  </div>;
}
