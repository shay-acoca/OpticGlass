// One-off: makes the three product files identical (the backend file is the
// source of truth, it is what the database holds) and replaces descriptions
// that named other models with English text built from each product's own
// fields. Colour names are translated to English, like the rest of the shop.
import { writeFileSync } from 'node:fs';
import { products } from '../backend/data/products.js';

const COLORS = {
  'Transparent Cristal': 'Crystal Clear',
  'Vert Forêt': 'Forest Green',
  'Bleu Océan': 'Ocean Blue',
  'Rose Poudré': 'Powder Pink',
  'Noir Minuit': 'Midnight Black',
  'Or Solaire': 'Solar Gold',
  'Argent Lunaire': 'Lunar Silver',
  'Écaille Tortue': 'Tortoiseshell',
  'Brun Terre': 'Earth Brown',
  'Gris Ardoise': 'Slate Grey',
};
const SHAPES = { round: 'round', geometric: 'geometric', oversized: 'oversized', 'cat-eye': 'cat-eye', square: 'square', aviator: 'aviator', rectangular: 'rectangular', browline: 'browline' };
const WHO = { women: 'women', men: 'men', unisex: 'everyone' };
const list = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

const fixed = products.map((p) => {
  const colors = p.colors.map((c) => COLORS[c] || c);
  const shape = SHAPES[p.frameShape] || p.frameShape;
  const material = p.material === 'Metal' ? 'metal' : 'acetate';
  const description =
    `${p.name} by ${p.brand} is ${p.category === 'sunglasses' ? `a pair of ${shape} sunglasses` : `a ${shape} optical frame`} in ${material}, designed for ${WHO[p.gender] || 'everyone'}. ` +
    `Available in ${list(colors)}. ` +
    (p.category === 'sunglasses'
      ? 'Part of the demo collection: lens specifications are not provided.'
      : 'Part of the demo collection: prescription lenses are not sold here.');
  return { ...p, colors, description };
});

const body = `export const products = ${JSON.stringify(fixed, null, 2)};\n`;
for (const f of ['backend/data/products.js', 'frontend/src/shared/data/products.js', 'frontend/src/shared/data/products_en.js']) writeFileSync(f, body);
console.log(`${fixed.length} products written`);
console.log(fixed[0].description);
