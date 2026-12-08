# OpticGlass

**English** · [Français](README.fr.md) · [עברית](README.he.md)

[![CI](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/ci.yml) [![CodeQL](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml/badge.svg)](https://github.com/shay-acoca/OpticGlass/actions/workflows/codeql.yml)

A demo e-commerce site for premium eyewear: catalogue, cart, orders, accounts and an admin dashboard.

**Live demo:** https://opticglass-web.onrender.com (static site, always on)
**API:** https://opticglass.onrender.com/api/products (free server: the first call can take up to a minute)

## Why I built it

I wanted a store where the hard parts are real: filters driven by the data, prices computed on the server, stock checked at checkout, and an admin who can actually manage orders.

## Main features

- **Catalogue** of 29 frames from real brands, shown with freely licensed, credited photos. Filters: optical or sun, shape, gender, material, colour, brand, price, search and sort. Filters stay in the URL.
- **Cart and demo checkout**: the API prices every order from the database, checks stock atomically and applies the promo codes. No real payment.
- **Accounts** (JWT), favourites, order history with cancellation, data export.
- **Admin dashboard**: products, orders, users and contact messages.
- **Through the Lens**: a scroll-driven 3D journey, and a studio to compare 9 lens tints in 6 settings. It is an aesthetic simulation, not lens specifications.
- Responsive down to 320 px. On phones, the filters open as a bottom sheet.

## Stack

React 18, Vite, React Router 7, Tailwind CSS, Framer Motion · Node.js, Express, MongoDB (Mongoose), JWT, bcrypt · Playwright, Jest · GitHub Actions · Render (static site + web service).

## How it works

- `frontend/`: the React single-page app. `npm run build` also writes a page for each route, so deep links work on static hosting.
- `backend/`: the Express API. `backend/utils/pricing.js` computes prices and is shared with the front end, so the totals always match.
- `scripts/catalogue.mjs`: the catalogue definition. `node scripts/build-catalogue.mjs` regenerates it, and the API syncs the database at start-up.

## Run it locally

```bash
cd backend && npm ci
cp .env.example .env        # MONGO_URI (or MONGODB_URI), JWT_SECRET
npm start                   # http://localhost:3005

cd ../frontend && npm ci
echo "VITE_API_URL=http://localhost:3005/api" > .env
npm run dev                 # http://localhost:3006
```

## Tests

```bash
cd backend && npm run test:unit && npm run test:int    # integration tests need MongoDB; CI starts one
cd frontend && npm test                                # Playwright
```

## Security

Passwords are hashed with bcrypt. The API has rate limiting and strips HTML and MongoDB operators from input. Order prices never come from the browser. CORS is restricted to the site. CodeQL runs on every push.

## Known limitations

- Payments are simulated.
- The "Through the Lens" tints are visual, not optical data.
- The free API server sleeps when idle.

## How I worked

OpticGlass started as one of my first full-stack projects. AI coding assistants (Claude) helped with later versions (catalogue, security, tests). I review, test and deploy every change.

© Shay Acoca. Photo credits are listed in the app.
