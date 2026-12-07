const features = [
  ["01", "Hand-painted geology", "The mapped surface prepared as a tactile object."],
  ["02", "3D-printed terrain", "Raised terrain produced for the selected map area."],
  ["03", "Made to order", "A3 format, printed after order confirmation."],
  ["04", "Manual payment", "A Linkwa link sent after the details are confirmed."],
];

export default function ReliefFeatureStrip() {
  return <section className="zmi-feature-strip" aria-label="Product and ordering facts"><div className="container"><div className="zmi-feature-grid">{features.map(([number, title, text]) => <div key={number}><span>{number}</span><strong>{title}</strong><p>{text}</p></div>)}</div></div></section>;
}
