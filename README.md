# Optic Glass

Hey! This is my e-commerce project for selling premium eyewear. I built it from scratch using React for the frontend and Express.js for the backend.

## Live demo

| | URL |
|---|---|
| Store | https://opticglass-web.onrender.com |
| API | https://opticglass.onrender.com/api/products |

Both run on Render's free plan: the first request after a pause can take up to a minute. The front end is a Render static site (`cd frontend && npm ci && npm run build && cp dist/index.html dist/404.html`, publish `frontend/dist`, env `VITE_API_URL`); the API is a Render web service (root `backend`, `npm install`, `npm start`). An empty database receives the demo catalog on first start; no user account is created automatically.

## What is this?

Optic Glass is a demo eyewear shop with a dark theme and gold accents. The catalogue shows 29 real frames (Ray-Ban, Persol, Prada, Gucci, Versace, American Optical and more) through freely licensed photos from Wikimedia Commons and Unsplash, each credited (`/credits` page, `frontend/public/images/products/photos/CREDITS.md`). Brand names only identify the frames in the photos: the shop is not affiliated with these brands, its prices are demo prices, and nothing is sold. Orders are demo orders (no card, no payment).

The catalogue is generated: edit `scripts/catalogue.mjs`, then run `node scripts/build-catalogue.mjs`. The API syncs the database with it at start-up (versioned).

## Tech I used

**Frontend:**
- React 18 with Vite (super fast builds)
- TailwindCSS for styling
- Framer Motion for animations
- React Router for navigation

**Backend:**
- Node.js with Express
- MongoDB for the database
- JWT for user authentication

## Main features

- Catalogue with real filters: optical or sun, shape, gender, material, colour, brand, price, search and sort. The counts come from the data and the filters stay in the URL.
- Through the Lens: a scroll-driven 3D journey and a studio to compare 9 tints in 6 settings (an aesthetic simulation, not lens specs).
- The collection in 3D: the photographed frames on a ring that turns as you scroll, then a way into the shop (static grid with reduced motion).
- Cart and demo checkout: the API prices every order from the database, checks stock atomically and applies the promo codes (`backend/utils/pricing.js`, shared with the front end).
- Accounts (JWT), favourites, order history with cancellation, data export.
- Admin dashboard: products, orders, users, contact messages.
- Responsive, down to 320 px; filters open as a bottom sheet on phones.

## How to run it locally

First, clone the repo:

```bash
git clone https://github.com/Sy2force/OpticGlass.git
cd OpticGlass
```

### Backend setup

```bash
cd backend
npm install
```

Create a `.env` file:

```
NODE_ENV=development
PORT=3005
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Then start it:

```bash
npm start
```

### Frontend setup

```bash
cd frontend
npm install
```

Create a `.env` file:

```
VITE_API_URL=http://localhost:3005/api
```

Then run:

```bash
npm run dev
```

Open `http://localhost:3006` in your browser.

## Deployment

I deploy the frontend on Render (static site) and the backend on Render too (web service). You need to set up the environment variables on Render for it to work.

**Backend variables on Render:**
- `MONGO_URI` - your MongoDB Atlas connection string
- `JWT_SECRET` - a random secret key
- `NODE_ENV` - set to `production`

**Frontend variables on Render:**
- `VITE_API_URL` - the API URL, for this deployment `https://opticglass.onrender.com/api`

## Project structure

```
OpticGlass/
├── backend/          # Express API
│   ├── controllers/  # Route handlers
│   ├── models/       # MongoDB schemas
│   ├── routes/       # API routes
│   └── server.js     # Entry point
│
├── frontend/         # React app
│   ├── src/
│   │   ├── pages/    # All the pages
│   │   ├── widgets/  # Reusable components
│   │   └── shared/   # Utils and helpers
│   └── index.html
│
└── README.md
```

## API endpoints

Here are the main ones:

- `POST /api/auth/register` - create an account
- `POST /api/auth/login` - log in
- `GET /api/products?limit=100` - products (filters: `category`, `gender`, `material`, `color`, `brand`, `minPrice`, `maxPrice`)
- `GET /api/products/:id` - one product
- `POST /api/cart/checkout` - place a demo order (prices computed on the server)
- `GET /api/orders/my-orders` - my orders
- `PATCH /api/orders/:id/cancel` - cancel one of my orders (stock is restored)

Admin routes need authentication and the admin role.

## Security stuff

- Passwords hashed with bcrypt, JWT authentication
- Rate limiting
- Client input: HTML stripped, MongoDB operators (`$ne`…) removed, regex filters escaped
- Order prices never come from the browser
- CORS configured

**Known dependency advisory (December 2026):** `npm audit` on the API reports 0 vulnerabilities. The frontend still reports one high-severity advisory in `react-router` 6.x (pulled in by `react-router-dom` 6). It is fixed only in React Router 7, a major update that changes the routing API, so it is planned as a separate migration and not applied yet.

## Tests

- Front end: Playwright (`npm test` in `frontend/`)
- API: `npm run test:unit` and `npm run test:int` in `backend/` (the integration tests need a MongoDB, CI starts one)

## Author

Built by Shay Acoca

GitHub: https://github.com/shay-acoca/OpticGlass

## License

MIT - do whatever you want with it
