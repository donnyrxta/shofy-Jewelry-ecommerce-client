import { useState } from "react";

export default function ReliefFormatSelector({ product, formats, onOrder }) {
  const [selectedId, setSelectedId] = useState(formats.find((format) => format.recommended)?.id || formats[formats.length - 1]?.id);
  const selected = formats.find((format) => format.id === selectedId) || formats[formats.length - 1];
  return <section className="zmi-format-selector" aria-labelledby="format-title">
    <div className="zmi-format-heading"><div><p className="zmi-eyebrow">Choose the format</p><h2 id="format-title">Three ways to hold the ground.</h2></div><p>Plate, Slab and Section are shown in descending order. Section is the current A3 orderable format; Plate and Slab are enquiry routes until their production specifications are confirmed.</p></div>
    <div className="zmi-format-options" role="radiogroup" aria-label="Relief format">
      {formats.map((format) => <button key={format.id} type="button" role="radio" aria-checked={selectedId === format.id} className={`zmi-format-card zmi-format-card--${format.id}${selectedId === format.id ? " is-selected" : ""}`} onClick={() => setSelectedId(format.id)}>
        {format.recommended && <span className="zmi-format-badge">Current format · Recommended</span>}
        <span className="zmi-format-card-top"><strong>{format.name}</strong><b>{format.priceLabel}</b></span><span className="zmi-format-status">{format.orderable ? "Orderable now" : "Enquiry only"}</span>
        <span>{format.description}</span>
      </button>)}
    </div>
    <div className="zmi-format-action"><div><strong>{selected.name}</strong><span>{selected.priceLabel} · {selected.orderable ? product.size || "A3" : "Enquiry only"}</span></div><button type="button" className="zmi-button zmi-button-primary" onClick={() => onOrder(selected)}>{selected.actionLabel}</button></div>
  </section>;
}
