export const SHIPMENT_STATUSES = ["Pending", "Picked Up", "In Transit", "Out for Delivery", "Delivered"];

export function generateTrackingId() {
  const part = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `PP-${part}`;
}

export function makeTimeline(status, note = "Shipment created and awaiting pickup.") {
  const index = Math.max(SHIPMENT_STATUSES.indexOf(status), 0);
  return SHIPMENT_STATUSES.slice(0, index + 1).map((label, i) => ({
    status: label,
    note: i === index ? note : (i === 0 ? "Booking confirmed." : "Parcel moved to the next delivery step."),
    time: i === index ? new Date().toISOString() : new Date(Date.now() - (index - i) * 3 * 60 * 60 * 1000).toISOString(),
  }));
}
