// Render static sites answer unknown paths with 404.html. Copying index.html
// to each public route makes deep links (shared links, refreshes) answer 200.
import { copyFileSync, mkdirSync } from 'node:fs';

const routes = [
  'about', 'auth', 'brands', 'cart', 'categories', 'checkout', 'compare', 'contact',
  'faq', 'favorites', 'gift-card', 'glasses', 'orders', 'profile', 'recommendations',
  'credits', 'reviews', 'stores', 'sunglasses', 'through-the-lens', 'user/dashboard',
];

for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync('dist/index.html', `dist/${route}/index.html`);
}
copyFileSync('dist/index.html', 'dist/404.html');
console.log(`SPA routes: ${routes.length} pages + 404.html`);
