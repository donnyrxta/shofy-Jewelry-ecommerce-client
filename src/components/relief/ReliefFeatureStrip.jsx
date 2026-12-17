const features = [
  ["Find your ground", "Map area and bulletin identify your edition."],
  ["See and feel the relief", "A physical A3 map, not another flat poster."],
  ["Bring geology into the room", "For shared discussion, displays and collections."],
  ["Order with clarity", "Confirm specifications, cost and delivery before payment."],
];

export default function ReliefFeatureStrip() {
  return <section className="zmi-feature-strip" aria-label="Product and ordering benefits"><div className="container"><div className="zmi-feature-grid">{features.map(([title, text]) => <div key={title}><strong>{title}</strong><p>{text}</p></div>)}</div></div></section>;
}
