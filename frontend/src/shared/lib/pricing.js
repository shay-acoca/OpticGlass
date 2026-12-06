// Demo pricing rules. The same file lives in frontend/src/shared/lib/pricing.js
// (CI checks that both copies are identical): the cart shows exactly what the
// API will record, and the API never trusts a price sent by the browser.

export const FREE_SHIPPING_FROM = 500;
export const SHIPPING_FEE = 25;

export const PROMO_CODES = {
  OPTIC10: { rate: 0.1, label: '10% off' },
  WELCOME20: { rate: 0.2, label: '20% off a first order', firstOrderOnly: true },
  VIP30: { rate: 0.3, label: '30% off' },
  FREESHIP: { rate: 0, freeShipping: true, label: 'Free shipping' },
};

export const normaliseCode = (code) => String(code || '').trim().toUpperCase();

export const findPromo = (code) => PROMO_CODES[normaliseCode(code)] || null;

/**
 * lines: [{ price, quantity }]. Returns every amount in whole shekels.
 */
export function priceOrder(lines, code) {
  const subtotal = lines.reduce((sum, l) => sum + Math.round(l.price) * l.quantity, 0);
  const promo = findPromo(code);
  const discount = promo ? Math.round(subtotal * promo.rate) : 0;
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_FROM || promo?.freeShipping ? 0 : SHIPPING_FEE;
  return {
    subtotal,
    discount,
    shipping,
    total: subtotal - discount + shipping,
    promoCode: promo ? normaliseCode(code) : null,
  };
}
