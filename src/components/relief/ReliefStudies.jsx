import { useState } from "react";
import { ZMI_HERO_MEDIA } from "@/data/catalog/media";

// Generic format studies are never associated with an edition's terrain or SEO images.
const studies = {
  "concept-macro": [800, 1200, "Close detail of the ridges and coloured surface of a relief concept"],
  "concept-card": [1024, 1024, "A complete rectangular raised-map concept viewed at an angle"],
  "catalogue-07": [900, 1200, "Illustrative relief with dark and light bands at the map edge"],
  "catalogue-09": [900, 1200, "Top-down view of a relief format example"],
  "catalogue-11": [900, 1200, "A low angle across ridges on a physical-format example"],
  "catalogue-12": [900, 1200, "Surface colours on a raised-map example"],
  "catalogue-13": [900, 1200, "Light falling across a raised-map edge"],
  "catalogue-14": [900, 1200, "An overhead detail of the different heights on a relief example"],
  "gemini-01": [1200, 896, "Illustrative presentation of a raised map on a dark tabletop"],
  "gemini-02": [1200, 896, "Concept showing a map and viewing lens on a desk. Frame and accessories are illustrative"],
  "zmi-hero": [1120, 1400, "A hand touching an illustrative raised map"],
};

export function Study({ name, eager = false, decorative = false }) {
  const [width, height, alt] = studies[name];
  const src = name === "zmi-hero" ? ZMI_HERO_MEDIA : `/products/media/${name}.webp`;
  return <img width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" src={src} alt={decorative ? "" : alt} />;
}

export default function ReliefStudies({ product }) {
  const [active, select] = useState(0);
  const views = [
    ["Detail", "concept-macro", "Illustrative close-up. Final relief and finish vary by order."],
    ["In hand", "zmi-hero", "Interaction concept. The hand gives context, not a measured scale."],
    ["Full view", "concept-card", "Full-format concept. No specific bulletin or terrain is depicted."],
    ["A3 size", null, "420 × 297 mm nominal sheet. Confirm the final outer dimensions with ZMI."],
  ];
  const [, name, caption] = views[active];
  const scale = product.mediaAssets.find(asset => asset.kind === "format");
  return <section className="study-pair" aria-labelledby="study-title">
    <figure>
      <div className={"study-frame" + (active >= 2 ? " study-full" : "")}>
        {name ? <Study name={name} key={name} /> : <img src={scale.url} alt={scale.alt} width="1200" height="900" />}
      </div>
      <figcaption aria-live="polite">{caption}</figcaption>
    </figure>
    <div>
      <p className="zmi-eyebrow">The physical map</p>
      <h2 id="study-title">Geology you<br />can feel.</h2>
      <p className="lede">Experience a geological map as a physical object. Bring familiar ground into the room and discover the relationship between geological artwork and raised relief.</p>
      <div className="study-switch" role="group" aria-label="Explore the format">
        {views.map(([label], i) => <button key={label} type="button" aria-pressed={active === i} onClick={() => select(i)}>{label}</button>)}
      </div>
    </div>
  </section>;
}
