import Mark from "./Mark";

export default function ReliefFeatureStrip({ count, format }) {
  const facts = [
    ["layers", count, "Catalogue map editions"],
    ["size", format, "Current nominal format"],
    ["order", "Made to order", "Production confirmed before payment"],
    ["book", "Named geological bulletins", "Source reference for each edition"],
  ];
  return <section className="zmi-feature-strip" aria-label="Catalogue facts">
    <dl className="container">{facts.map(([icon, title, detail]) =>
      <div key={icon}><dt><Mark name={icon} size={32} />{title}</dt><dd>{detail}</dd></div>
    )}</dl>
  </section>;
}
