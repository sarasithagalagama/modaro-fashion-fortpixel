export function formatPrice(cents: number): string {
  const dollars = cents / 100;
  return Number.isInteger(dollars) ? `$${dollars}` : `$${dollars.toFixed(2)}`;
}

export function isTshirtProduct(name: string, subcategory: string): boolean {
  const text = `${name} ${subcategory}`.toLowerCase();
  return text.includes('tee') || text.includes('t-shirt');
}

export const FREE_SHIPPING_THRESHOLD_CENTS = 9900; // $99.00
export const STANDARD_SHIPPING_CENTS = 800; // $8.00
export const EXPRESS_SHIPPING_CENTS = 1800; // $18.00
export const PROMO_CODE = 'MODARO20';
