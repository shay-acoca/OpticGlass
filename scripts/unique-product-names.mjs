// One-off: 11 product names were used twice or three times (different houses).
// Later occurrences get the frame shape appended, so each name is unique.
// backend/data/renames.js keeps old → new names so the database can follow.
import { writeFileSync } from 'node:fs';
import { products } from '../backend/data/products.js';

const cap = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('-');
const seen = new Set();
const renames = [];
const fixed = products.map((p) => {
  if (!seen.has(p.name)) { seen.add(p.name); return p; }
  const name = `${p.name} ${cap(p.frameShape)}`;
  if (seen.has(name)) throw new Error(`still not unique: ${name}`);
  seen.add(name);
  renames.push({ brand: p.brand, from: p.name, to: name });
  return { ...p, name, description: p.description.replace(p.name, name) };
});
const body = `export const products = ${JSON.stringify(fixed, null, 2)};\n`;
for (const f of ['backend/data/products.js', 'frontend/src/shared/data/products.js', 'frontend/src/shared/data/products_en.js']) writeFileSync(f, body);
writeFileSync('backend/data/renames.js', `// Products renamed on 2026-12-06 because their names were duplicated.\nexport const renames = ${JSON.stringify(renames, null, 2)};\n`);
console.log(renames.map((r) => `${r.brand}: ${r.from} → ${r.to}`).join('\n'));
