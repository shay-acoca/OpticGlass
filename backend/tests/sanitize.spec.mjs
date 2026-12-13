import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeInput } from '../middlewares/validateMiddleware.js';

const run = (body) => {
  const req = { body, query: {}, params: {} };
  sanitizeInput(req, {}, () => {});
  return req.body;
};

test('tags are removed and MongoDB operators are dropped', () => {
  assert.deepEqual(run({ name: ' <b>Ray</b> ', email: { $ne: null }, 'a.b': 1 }), { name: 'Ray' });
});

test('a long run of "<" without ">" is handled in linear time', () => {
  const started = Date.now();
  const out = run({ note: '<'.repeat(100_000) });
  assert.equal(out.note.length, 100_000);
  assert.ok(Date.now() - started < 500, 'sanitizing 100 000 characters must stay fast');
});
