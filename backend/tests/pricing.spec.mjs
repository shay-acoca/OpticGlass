import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceOrder, findPromo, FREE_SHIPPING_FROM, SHIPPING_FEE } from '../utils/pricing.js';

test('shipping is charged below the threshold and free from it', () => {
  assert.equal(priceOrder([{ price: 200, quantity: 1 }]).shipping, SHIPPING_FEE);
  assert.equal(priceOrder([{ price: FREE_SHIPPING_FROM, quantity: 1 }]).shipping, 0);
  assert.equal(priceOrder([]).total, 0);
});

test('promo codes are case-insensitive and computed on the subtotal', () => {
  const p = priceOrder([{ price: 250, quantity: 2 }], ' welcome20 ');
  assert.deepEqual(p, { subtotal: 500, discount: 100, shipping: 0, total: 400, promoCode: 'WELCOME20' });
});

test('FREESHIP removes shipping only', () => {
  const p = priceOrder([{ price: 120, quantity: 1 }], 'freeship');
  assert.equal(p.discount, 0);
  assert.equal(p.shipping, 0);
  assert.equal(p.total, 120);
});

test('unknown codes are ignored', () => {
  assert.equal(findPromo('FREE100'), null);
  assert.equal(priceOrder([{ price: 120, quantity: 1 }], 'FREE100').promoCode, null);
});
