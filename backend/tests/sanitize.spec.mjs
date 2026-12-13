import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeInput } from '../middlewares/validateMiddleware.js';

const run = (body, query = {}, params = {}) => {
  const req = { body, query, params };
  sanitizeInput(req, {}, () => {});
  return req;
};

test('MongoDB operators and dotted keys are dropped from body, query and params', () => {
  const req = run({ email: { $ne: null }, 'a.b': 1, name: 'Ray' }, { sort: { $gt: '' } }, { id: { $where: '1' } });
  assert.deepEqual(req.body, { name: 'Ray' });
  assert.deepEqual(req.query, {});
  assert.deepEqual(req.params, {});
});

test('no angle bracket survives, so no HTML element can be formed', () => {
  for (const attack of ['<script>alert(1)</script>', '<scr<script>ipt>alert(1)', '<img src=x onerror=alert(1)>', '<<script>>', '<svg/onload=alert(1)>']) {
    assert.equal(/[<>]/.test(run({ x: attack }).body.x), false, attack);
  }
});

test('nested values in arrays and objects are sanitized too', () => {
  const req = run({ items: [{ note: '<b>hi</b>' }], meta: { tag: '<i>' } });
  assert.equal(req.body.items[0].note, 'bhi/b');
  assert.equal(req.body.meta.tag, 'i');
});

test('ordinary text is kept as typed', () => {
  assert.equal(run({ x: '  Ray-Ban Wayfarer, 52 mm — €120 & free case ' }).body.x, 'Ray-Ban Wayfarer, 52 mm — €120 & free case');
});

test('a long run of "<" without ">" is handled in linear time', () => {
  const started = Date.now();
  const out = run({ note: '<'.repeat(100_000) + 'x'.repeat(100_000) });
  assert.equal(out.body.note, 'x'.repeat(100_000));
  assert.ok(Date.now() - started < 500, 'sanitizing 200 000 characters must stay fast');
});
