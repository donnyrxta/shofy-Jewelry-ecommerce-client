import { useState } from "react";
import Image from "next/image";
import styles from "./ReliefMapGallery.module.css";

const captions = {
  identity: "Listing identity. The shape is a format symbol, not geographic terrain.",
  illustrative: "Shared format illustration only. Not a photograph of a finished print or a map-accurate rendering of this area.",
  format: "Nominal A3 sheet dimensions. Final orientation, crop, outer dimensions and finish require confirmation.",
  reference: "Product facts for your enquiry. Not a geological certificate or a terrain render.",
};
export default function ReliefMapGallery({ product }) {
  const assets = product.mediaAssets;
  const [selected, setSelected] = useState(0);
  const active = assets[selected] || assets[0];
  return <div className={styles.gallery} data-map-gallery>
    <div className={styles.main}><Image src={active.url} alt={active.alt} width={1200} height={active.kind === "reference" ? 800 : 900} priority={selected === 0} sizes="(max-width: 991px) 100vw, 58vw" /></div>
    <p className={styles.caption} aria-live="polite">{captions[active.kind]}</p>
    <div className={styles.tabs} aria-label="Product image views">{assets.map((asset, index) => <button key={asset.url} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}><Image src={asset.url} alt="" width={144} height={108} sizes="144px" /><span>{asset.label}</span></button>)}</div>
    <a className={styles.download} href={active.url} target="_blank" rel="noopener noreferrer">Open current image at full size ↗</a>
  </div>;
}
