const CATEGORY_RATE = { Document: 0, Parcel: 2.5, Fragile: 5, "Food & perishables": 3.5 };

export function calculatePrice(weight, speed, category) {
  const kg = Math.max(Number(weight) || 0, 0.25);
  const base = 4.5;
  const weightCost = Math.max(kg - 0.5, 0) * 1.8;
  const speedCost = speed === "Express" ? 6 : 0;
  const categoryCost = CATEGORY_RATE[category] ?? 2.5;
  return Math.round((base + weightCost + speedCost + categoryCost) * 100) / 100;
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount || 0);
}
