/** Minimal variant data sent to the browser for the cart (no descriptions, keeps the bundle small). */
export type CartVariant = {
  sku: string;
  slug: string;
  name: string;
  label: string;
  grams: number;
  price: number;
  image: string;
  inStock: boolean;
};

export type CartLine = { sku: string; qty: number };

export const MAX_QTY = 20;
export const MAX_LINES = 20;
export const SKU_PATTERN = /^USH-[A-Z0-9-]{2,24}$/;
