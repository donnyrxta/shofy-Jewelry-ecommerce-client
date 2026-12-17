import { MessagingLink } from "./Campaign";

export default function ReliefFormatSelector({ product, formats }) {
  return <details className="format-choice">
    <summary>Other formats and enquiries</summary>
    <p>The Section is the current A3 format. Ask ZMI to confirm whether a different size or presentation is possible.</p>
    {formats.filter(item => !item.orderable).map(item =>
      <div key={item.id}>
        <strong>{item.name} · Enquiry only</strong>
        <MessagingLink className="zmi-text-link" product={product} message={`Hello ZMI. Can you confirm specifications and a quote for ${item.name} for ${product.title}, bulletin ${product.bulletinId}?`}>{item.actionLabel}</MessagingLink>
      </div>
    )}
  </details>;
}
