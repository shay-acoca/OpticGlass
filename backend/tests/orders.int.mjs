// Integration test for demo orders. Needs a MongoDB: CI starts one as a
// service (MONGO_URI). Run: MONGO_URI=mongodb://localhost:27017/og_test node --test tests/orders.int.mjs
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import mongoose from 'mongoose';
import { products as DATA } from '../data/products.js';

const N = DATA.length;

const PORT = 3999;
const API = `http://localhost:${PORT}/api`;
let server;

const call = async (path, { token, ...init } = {}) => {
  const res = await fetch(API + path, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });
  return { status: res.status, body: await res.json() };
};
const post = (path, body, token) => call(path, { method: 'POST', body: JSON.stringify(body), token });

const register = async (tag) => {
  const r = await post('/auth/register', {
    firstName: 'Test', lastName: tag, email: `${tag}-${Date.now()}@example.test`, password: 'demo-password-1',
  });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  return r.body.data.token;
};

let products;
before(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await mongoose.connection.db.dropDatabase();
  await mongoose.disconnect();
  server = spawn('node', ['server.js'], {
    env: { ...process.env, PORT: String(PORT), JWT_SECRET: 'test-only-secret', NODE_ENV: 'development' },
    stdio: 'inherit',
  });
  for (let i = 0; i < 60; i++) {
    try {
      const r = await call('/products?limit=100');
      if (r.body.data?.length === N) { products = r.body.data; return; }
    } catch { /* not up yet */ }
    await new Promise((ok) => setTimeout(ok, 500));
  }
  throw new Error(`API did not start with the ${N} catalogue products`);
});
after(() => server?.kill());

test('catalogue: names unique, no ratings, every photo credited', () => {
  assert.equal(new Set(products.map((p) => p.name)).size, N);
  assert.ok(products.every((p) => !p.rating && !p.reviewsCount && !p.originalPrice));
  assert.ok(products.every((p) => p.photo?.author && p.photo?.license && p.photo?.page));
});

test('a price sent by the browser is ignored', async () => {
  const token = await register('price');
  const p = products.find((x) => x.stock >= 2);
  const r = await post('/orders', { items: [{ productId: p._id, quantity: 2, price: 1 }], totalAmount: 1 }, token);
  assert.equal(r.status, 201, JSON.stringify(r.body));
  const o = r.body.data;
  assert.equal(o.subtotal, p.price * 2);
  assert.equal(o.totalAmount, o.subtotal - o.discount + o.shipping);
  assert.equal(o.paymentStatus, 'demo');
});

test('promo, first-order rule, stock and cancel', async () => {
  const token = await register('promo');
  const p = products.find((x) => x.stock >= 3);
  const before = (await call(`/products/${p._id}`)).body.data.stock;

  const first = await post('/cart/checkout', { items: [{ productId: p._id, quantity: 1 }], promoCode: 'welcome20' }, token);
  assert.equal(first.status, 201, JSON.stringify(first.body));
  assert.equal(first.body.data.discount, Math.round(p.price * 0.2));
  assert.equal((await call(`/products/${p._id}`)).body.data.stock, before - 1);

  const again = await post('/cart/checkout', { items: [{ productId: p._id, quantity: 1 }], promoCode: 'WELCOME20' }, token);
  assert.equal(again.status, 400);

  const bogus = await post('/cart/checkout', { items: [{ productId: p._id, quantity: 1 }], promoCode: 'FREE100' }, token);
  assert.equal(bogus.status, 400);

  const tooMany = await post('/cart/checkout', { items: [{ productId: p._id, quantity: 9999 }] }, token);
  assert.equal(tooMany.status, 400);

  const cancel = await call(`/orders/${first.body.data._id}/cancel`, { method: 'PATCH', token });
  assert.equal(cancel.status, 200);
  assert.equal((await call(`/products/${p._id}`)).body.data.stock, before);
  const twice = await call(`/orders/${first.body.data._id}/cancel`, { method: 'PATCH', token });
  assert.equal(twice.status, 409);
});

test('another user cannot read or cancel my order', async () => {
  const mine = await register('owner');
  const other = await register('other');
  const p = products.find((x) => x.stock >= 1);
  const o = await post('/orders', { items: [{ productId: p._id, quantity: 1 }] }, mine);
  assert.equal((await call(`/orders/${o.body.data._id}`, { token: other })).status, 403);
  assert.equal((await call(`/orders/${o.body.data._id}/cancel`, { method: 'PATCH', token: other })).status, 404);
});

test('orders need a signed-in user', async () => {
  const r = await post('/orders', { items: [{ productId: products[0]._id, quantity: 1 }] });
  assert.equal(r.status, 401);
});

test('query operators and regex characters are neutralised', async () => {
  const op = await call('/products?category[$ne]=optical&limit=100');
  assert.equal(op.status, 200);
  assert.equal(op.body.data.length, N, 'the $ne operator must be dropped, not applied');
  const rx = await call('/products?material=(a+)+$&limit=100');
  assert.equal(rx.status, 200);
  assert.equal(rx.body.data.length, 0);
  const big = await call('/products?limit=100000');
  assert.ok(big.body.data.length <= 100);
});

test('an unknown product id is a 404, not a server error', async () => {
  assert.equal((await call('/products/prod_1_local')).status, 404);
});

test('a cart line from the bundled catalogue is matched by house and name', async () => {
  const token = await register('local');
  const p = products.find((x) => x.stock >= 1);
  const r = await post('/cart/checkout', { items: [{ productId: 'prod_1_local', name: p.name, brand: p.brand, quantity: 1 }] }, token);
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.equal(r.body.data.items[0].price, p.price);
  assert.equal(r.body.data.items[0].name, p.name, 'orders keep a snapshot of the product');
});

test('contact messages reach the admin inbox', async () => {
  const r = await post('/contact', { firstName: 'Dana', lastName: 'Levi', email: 'dana@example.test', subject: 'Hello', message: 'A question about the demo.', status: 'replied' });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.equal(r.body.data.name, 'Dana Levi');
  assert.equal(r.body.data.status, 'unread', 'status must not come from the client');
});
