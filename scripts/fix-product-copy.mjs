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

// What each photo actually shows (checked by eye on a contact sheet): every
// product using a photo takes its shape, material and main colour from it.
// [shape, material, frame colour]
const PHOTO = {
  'sun-01': ['aviator', 'Metal', 'Solar Gold'], 'sun-02': ['aviator', 'Metal', 'Solar Gold'],
  'sun-03': ['square', 'Acetate', 'Midnight Black'], 'sun-04': ['square', 'Acetate', 'Midnight Black'],
  'sun-05': ['square', 'Acetate', 'Tortoiseshell'], 'sun-06': ['round', 'Metal', 'Solar Gold'],
  'sun-07': ['round', 'Acetate', 'Midnight Black'], 'sun-08': ['geometric', 'Metal', 'Solar Gold'],
  'sun-09': ['oversized', 'Acetate', 'Midnight Black'], 'sun-10': ['cat-eye', 'Acetate', 'Tortoiseshell'],
  'sun-11': ['aviator', 'Metal', 'Midnight Black'], 'sun-12': ['geometric', 'Metal', 'Solar Gold'],
  'sun-13': ['aviator', 'Metal', 'Solar Gold'], 'sun-14': ['aviator', 'Metal', 'Lunar Silver'],
  'sun-15': ['round', 'Metal', 'Solar Gold'], 'sun-16': ['aviator', 'Metal', 'Solar Gold'],
  'sun-17': ['geometric', 'Metal', 'Powder Pink'], 'sun-18': ['square', 'Acetate', 'Crystal Clear'],
  'sun-19': ['square', 'Acetate', 'Ocean Blue'], 'sun-20': ['square', 'Acetate', 'Midnight Black'],
  'optical-01': ['round', 'Metal', 'Midnight Black'], 'optical-02': ['browline', 'Acetate', 'Midnight Black'],
  'optical-03': ['round', 'Metal', 'Midnight Black'], 'optical-04': ['browline', 'Acetate', 'Tortoiseshell'],
  'optical-05': ['aviator', 'Metal', 'Lunar Silver'], 'optical-06': ['geometric', 'Metal', 'Solar Gold'],
  'optical-07': ['browline', 'Acetate', 'Tortoiseshell'], 'optical-08': ['aviator', 'Metal', 'Lunar Silver'],
  'optical-09': ['cat-eye', 'Acetate', 'Crystal Clear'], 'optical-10': ['square', 'Acetate', 'Crystal Clear'],
  'optical-11': ['square', 'Acetate', 'Crystal Clear'], 'optical-12': ['square', 'Acetate', 'Midnight Black'],
  'optical-13': ['aviator', 'Metal', 'Solar Gold'], 'optical-14': ['rectangular', 'Metal', 'Slate Grey'],
  'optical-15': ['rectangular', 'Acetate', 'Tortoiseshell'],
};
const photoKey = (p) => p.images[0].split('/').pop().replace('.jpg', '');

const fixed = products.map((src) => {
  const seen = PHOTO[photoKey(src)];
  if (!seen) throw new Error(`no photo entry for ${src.images[0]}`);
  const [frameShape, mat, main] = seen;
  const others = src.colors.map((c) => COLORS[c] || c).filter((c) => c !== main);
  const p = { ...src, frameShape, material: mat };
  const colors = [main, ...others].slice(0, Math.max(src.colors.length, 1));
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
