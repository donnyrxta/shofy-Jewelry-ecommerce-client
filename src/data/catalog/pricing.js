// Applies to the public A3 catalogue only. Custom work is assessed separately.
export const A3_START_USD = 400.95;
export const SLAB_GUIDE_USD = 780.95;
export const PLATE_GUIDE_USD = 1950.95;

const decimal = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const usd = amount => "US$" + decimal.format(amount);

export function priceLabel(product) {
  return Number.isFinite(product.priceUsd) ? "From " + usd(product.priceUsd) : "Price on request";
}

export function startingSubtotal(items) {
  return items.reduce((cents, item) =>
    cents + (Number.isFinite(item.priceUsd) ? Math.round(item.priceUsd * 100) * item.orderQuantity : 0), 0) / 100;
}
