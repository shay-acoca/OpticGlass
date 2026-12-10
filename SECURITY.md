# Security policy

## Supported version

Only the `main` branch and the live deployment at https://opticglass-web.onrender.com (API: https://opticglass.onrender.com) are maintained. Older branches and tags do not receive fixes.

## Reporting a vulnerability

Please do not open a public issue. Email **shayacoca20@gmail.com** with `Security: OpticGlass` in the subject, the affected page, route or file, the steps to reproduce and the impact you expect. I reply within 7 days, and a confirmed issue is fixed before anything is made public. This is a portfolio project: there is no bug bounty.

## Scope

The React front end and the Express API in this repository. No real payment is taken.

## Measures in place

- The server prices every order from the database and ignores prices sent by the browser.
- Stock is reserved with a conditional atomic update, so two orders cannot take the last unit.
- JWT authentication (`protect`) and an admin check (`admin`) on admin routes; image uploads are admin-only.
- Helmet headers and rate limiting on the API.
- CodeQL and the order integration tests (against a real MongoDB) run in CI.
