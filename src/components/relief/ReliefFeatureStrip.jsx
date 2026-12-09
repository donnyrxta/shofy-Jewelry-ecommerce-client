const features = [
  ["01", "Source-linked map detail", "The area and bulletin reference stay visible."],
  ["02", "Raised printed relief", "Geological surface detail you can see and feel."],
  ["03", "Made to order in Zimbabwe", "A3 format, printed after order confirmation."],
  ["04", "Confirm before payment", "Map, production and delivery checked before Linkwa."],
];

export default function ReliefFeatureStrip() {
  return <section className="zmi-feature-strip" aria-label="Product and ordering facts"><div className="container"><div className="zmi-feature-grid">{features.map(([number, title, text]) => <div key={number}><span>{number}</span><strong>{title}</strong><p>{text}</p></div>)}</div></div></section>;
}
