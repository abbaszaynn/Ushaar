const pkr = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

/** Rs 1,850 */
export function formatPrice(amount: number): string {
  return `Rs ${pkr.format(Math.round(amount))}`;
}

/** 250 g, 1 kg */
export function formatWeight(grams: number): string {
  return grams >= 1000 && grams % 1000 === 0 ? `${grams / 1000} kg` : `${grams} g`;
}

export function pricePerKg(price: number, grams: number): string {
  return `${formatPrice((price / grams) * 1000)} / kg`;
}
