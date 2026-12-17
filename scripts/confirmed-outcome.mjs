// Offline adapter only. Build payloads from reviewed business records.
 // It is never imported by the browser and does not transmit data.
export function confirmedOutcome({ reference, status, evidenceId, amountUsd, consent }) {
  if (consent !== true || !reference || !evidenceId) return null;
  if (status === "qualified_enquiry") return { event_name: "Lead", event_id: "qualified-" + reference };
  if (status !== "confirmed_paid_order" || !Number.isFinite(amountUsd) || amountUsd <= 0) return null;
  return { event_name: "Purchase", event_id: "paid-" + reference, custom_data: { currency: "USD", value: amountUsd } };
}
