# Input sanitizer — security analysis

`backend/middlewares/validateMiddleware.js` → `sanitizeInput`, registered for every request in `server.js` (`app.use(sanitizeInput)`), before any route.

## What it does to each request
| Input | Transformation |
|---|---|
| `req.body`, `req.query`, `req.params` | walked recursively (objects, arrays) |
| keys starting with `$` or containing `.` | dropped (no MongoDB operator or dotted path can reach a query) |
| objects left empty after that | dropped |
| strings | trimmed, then every `<` and `>` removed: `replace(/[<>]/g, '')` |

Then Joi validators and the controllers run on the cleaned values.

## Where the data goes
- **MongoDB**, through Mongoose with plain values only (operators removed above).
- **React** (catalogue, cart, orders, account, admin dashboard, contact messages). React escapes text by default. The code base has no `dangerouslySetInnerHTML`, `innerHTML`, `insertAdjacentHTML` or `document.write`, and the API sends no HTML email.

## Why the string rule is complete
An HTML element needs a `<`. After `replace(/[<>]/g, '')` the string contains no `<` and no `>`, whatever the input (nested or broken tags such as `<scr<script>ipt>` included). The rule is one character class, so it runs in linear time.

## History
| Version | Rule | Problem |
|---|---|---|
| before 13/12/2026 | `/<[^>]*>/g` | quadratic: 100 000 `<` blocked the event loop ~3.4 s (CodeQL: polynomial regex); a broken tag could leave `<script` (CodeQL: incomplete multi-character sanitization) |
| intermediate (PR #16) | `/<[^<>]*>\|[<>]/g` | linear and complete, but CodeQL still reported the multi-character pattern |
| now | `/[<>]/g` | linear, complete, no multi-character pattern; tag names typed as text stay visible as plain text (`<b>hi</b>` → `bhi/b`), which only affects input that contains HTML |

The unused front-end helper `sanitizeString` (`frontend/src/shared/lib/validators.js`) was removed: it was never imported and held two CodeQL alerts.

## Tests (`backend/tests/sanitize.spec.mjs`, run by `npm run test:unit` in CI)
1. operators and dotted keys dropped from body, query and params;
2. five XSS payloads (script, nested script, `img onerror`, doubled brackets, `svg onload`): no `<` or `>` left;
3. nested arrays and objects sanitized;
4. ordinary text (accents, €, &, dashes) kept as typed;
5. 200 000 characters, half of them `<`, sanitized in under 500 ms.

## Defence in depth still in place
Helmet headers, rate limiting, Joi validation, server-side prices and stock, bcrypt, JWT with server-side role checks.
