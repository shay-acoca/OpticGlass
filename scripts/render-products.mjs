// Draws the 35 product images of the demo catalogue as studio renders.
// The previous files were catalogue photos of a real brand (logo visible),
// shown under fictional houses. Each render keeps what the photo showed:
// shape, material, frame colour and lens tint (see PHOTO in
// fix-product-copy.mjs), with no logo or brand mark.
//
// Run from the repository root (needs Chrome or Playwright's Chromium):
//   node scripts/render-products.mjs [/path/to/chrome]
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { chromium } from '../frontend/node_modules/playwright/index.mjs';

// key: [shape, material, frame colour, lens tint, options]
const PRODUCTS = {
  'sun-01': ['aviator', 'metal', 'gold', 'green', { doubleBridge: true }],
  'sun-02': ['aviator', 'metal', 'gold', 'brown', { doubleBridge: true }],
  'sun-03': ['square', 'acetate', 'black', 'green'],
  'sun-04': ['square', 'acetate', 'black', 'green', { slim: true }],
  'sun-05': ['square', 'acetate', 'tortoise', 'green'],
  'sun-06': ['round', 'metal', 'gold', 'green'],
  'sun-07': ['round', 'acetate', 'black', 'grey', { keyhole: true }],
  'sun-08': ['geometric', 'metal', 'gold', 'green'],
  'sun-09': ['oversized', 'acetate', 'black', 'grey'],
  'sun-10': ['cat-eye', 'acetate', 'tortoise', 'brown'],
  'sun-11': ['aviator', 'metal', 'black', 'green', { doubleBridge: true }],
  'sun-12': ['geometric', 'metal', 'gold', 'green', { sides: 8 }],
  'sun-13': ['aviator', 'metal', 'gold', 'blueMirror', { doubleBridge: true }],
  'sun-14': ['aviator', 'metal', 'silver', 'silverMirror', { doubleBridge: true }],
  'sun-15': ['round', 'metal', 'gold', 'brown'],
  'sun-16': ['aviator', 'metal', 'gold', 'green', { doubleBridge: true }],
  'sun-17': ['geometric', 'metal', 'rose', 'pink'],
  'sun-18': ['square', 'acetate', 'crystal', 'grey'],
  'sun-19': ['square', 'acetate', 'blue', 'blueGrey'],
  'sun-20': ['square', 'acetate', 'black', 'yellow'],
  'optical-01': ['round', 'metal', 'black', 'clear'],
  'optical-02': ['browline', 'acetate', 'black', 'clear', { rim: 'silver' }],
  'optical-03': ['round', 'metal', 'black', 'clear', { large: true }],
  'optical-04': ['browline', 'acetate', 'tortoise', 'clear', { rim: 'gold' }],
  'optical-05': ['aviator', 'metal', 'silver', 'clear', { doubleBridge: true }],
  'optical-06': ['geometric', 'metal', 'gold', 'clear'],
  'optical-07': ['browline', 'acetate', 'tortoise', 'clear', { rim: 'gold', slim: true }],
  'optical-08': ['aviator', 'metal', 'silver', 'clear', { doubleBridge: true, slim: true }],
  'optical-09': ['cat-eye', 'acetate', 'crystal', 'clear', { soft: true }],
  'optical-10': ['square', 'acetate', 'crystal', 'clear', { slim: true }],
  'optical-11': ['square', 'acetate', 'crystal', 'clear', { large: true }],
  'optical-12': ['square', 'acetate', 'black', 'clear'],
  'optical-13': ['aviator', 'metal', 'gold', 'clear', { doubleBridge: true }],
  'optical-14': ['rectangular', 'metal', 'slate', 'clear', { rimless: true }],
  'optical-15': ['rectangular', 'acetate', 'tortoise', 'clear'],
};

const W = 1200;
const H = 900;
const CX = 600;
const CY = 420;
const GAP = 46; // half of the bridge width

// ---------- lens outlines (right lens, centred on 0,0; +x = temple side) ----------
const sample = (fn, n = 160) => Array.from({ length: n }, (_, i) => fn((i / n) * Math.PI * 2));
const superellipse = (a, b, e) => (t) => {
  const c = Math.cos(t);
  const s = Math.sin(t);
  return [a * Math.sign(c) * Math.abs(c) ** (2 / e), b * Math.sign(s) * Math.abs(s) ** (2 / e)];
};

function outline(shape, o) {
  const k = o.large ? 1.08 : o.slim ? 0.94 : 1;
  switch (shape) {
    case 'round':
      return sample((t) => [158 * k * Math.cos(t), 150 * k * Math.sin(t)]);
    case 'square':
      return sample(superellipse(178 * k, (o.slim ? 118 : 134) * k, 5));
    case 'rectangular':
      return sample(superellipse(184, 106, 6));
    case 'oversized':
      return sample((t) => {
        const [x, y] = superellipse(196, 170, 3.6)(t);
        return [x, y > 0 ? y * (1 + 0.08 * (x / 196)) : y];
      });
    case 'geometric': {
      const n = o.sides || 6;
      return Array.from({ length: n }, (_, i) => {
        const t = (i / n) * Math.PI * 2 + (n === 8 ? Math.PI / 8 : 0);
        return [170 * Math.cos(t), 150 * Math.sin(t)];
      });
    }
    case 'aviator':
      return sample((t) => {
        let x = 178 * k * Math.cos(t);
        let y = 168 * k * Math.sin(t);
        if (y < 0) y *= 0.6; // nearly straight brow line
        else x -= 52 * (y / 168) ** 1.6; // teardrop leaning towards the nose
        return [x + 12, y - 6];
      }, 240);
    case 'cat-eye':
      return sample((t) => {
        let [x, y] = superellipse(184, 128, o.soft ? 2.6 : 3)(t);
        const out = Math.max(0, x / 184);
        if (y < 0) y -= (o.soft ? 28 : 52) * out ** 2 * (-y / 128 + 0.2);
        else y *= 1 - 0.22 * out;
        return [x, y];
      }, 220);
    case 'browline':
      return sample((t) => {
        let [x, y] = superellipse(170 * k, 130, 2.8)(t);
        if (y < 0) y *= 0.82;
        return [x, y];
      });
    default:
      throw new Error(shape);
  }
}

const path = (pts, mirror = false, dx = 0) =>
  'M' + pts.map(([x, y]) => `${(mirror ? -x : x) + dx},${y + CY}`).join('L') + 'Z';

// ---------- colours ----------
const FRAMES = {
  gold: { stops: ['#7a5c12', '#e9d27f', '#b8901f', '#f4e3a1', '#8f6d17'], metal: true },
  silver: { stops: ['#7d8288', '#f3f5f7', '#a8adb3', '#ffffff', '#8b9096'], metal: true },
  rose: { stops: ['#9d6754', '#f2cdbd', '#c08a75', '#fbe2d6', '#a8705c'], metal: true },
  slate: { stops: ['#4b545c', '#a9b2ba', '#5f6b76', '#c7ced4', '#4f5962'], metal: true },
  black: { stops: ['#050506', '#2c2c30', '#0b0b0c', '#3a3a3f', '#070708'] },
  tortoise: { pattern: true, base: '#3b200c' },
  blue: { pattern: true, base: '#14294a', blue: true },
  crystal: { crystal: true },
};

const TINTS = {
  green: ['#273425', '#3d4b33', 0.94],
  brown: ['#4a2a12', '#c2894c', 0.9],
  grey: ['#1f1f22', '#8e8e95', 0.9],
  blueMirror: ['#1d3fd1', '#2fd4f0', 0.95],
  silverMirror: ['#8fa3b8', '#eef2f6', 0.95],
  pink: ['#7c2f3e', '#c56d7c', 0.88],
  blueGrey: ['#25313d', '#4d5c6b', 0.93],
  yellow: ['#e9c14f', '#f8e7a3', 0.82],
  clear: ['#dfe7ec', '#ffffff', 0.18],
};

function defs(frame, tint) {
  const f = FRAMES[frame];
  const [t0, t1, op] = TINTS[tint];
  const metal = f.stops
    ? `<linearGradient id="frame" x1="0" y1="0" x2="0.15" y2="1">${f.stops
        .map((c, i) => `<stop offset="${i / (f.stops.length - 1)}" stop-color="${c}"/>`)
        .join('')}</linearGradient>`
    : '';
  // Tortoiseshell / blue havana: a mottled pattern of soft blobs.
  let pattern = '';
  if (f.pattern) {
    let seed = frame === 'blue' ? 7 : 3;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const spots = Array.from({ length: 140 }, () => {
      const c = f.blue
        ? ['#2f5d93', '#4b7fc0', '#0d1d36', '#6b95c9'][Math.floor(rnd() * 4)]
        : ['#8a4f1c', '#b8752f', '#1e0f05', '#5c3311', '#d19a52'][Math.floor(rnd() * 5)];
      return `<ellipse cx="${(rnd() * 240).toFixed(1)}" cy="${(rnd() * 240).toFixed(1)}" rx="${(6 + rnd() * 26).toFixed(1)}" ry="${(4 + rnd() * 14).toFixed(1)}" fill="${c}" opacity="${(0.35 + rnd() * 0.5).toFixed(2)}" transform="rotate(${(rnd() * 180).toFixed(0)})"/>`;
    }).join('');
    pattern = `<pattern id="frame" patternUnits="userSpaceOnUse" width="240" height="240"><rect width="240" height="240" fill="${f.base}"/><g filter="url(#soft)">${spots}</g></pattern>`;
  }
  return `
  <defs>
    <radialGradient id="bg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#fbfbfa"/><stop offset="0.7" stop-color="#ececea"/><stop offset="1" stop-color="#dededb"/></radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="shadow" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="drop" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000" flood-opacity="0.22"/></filter>
    <linearGradient id="tint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t0}"/><stop offset="1" stop-color="${t1}"/></linearGradient>
    <linearGradient id="gloss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0.75"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.12"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="crystal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="0.45" stop-color="#c3ccd3" stop-opacity="0.85"/><stop offset="1" stop-color="#eef2f5" stop-opacity="0.95"/></linearGradient>
    ${metal}${pattern}
  </defs>`.replace('__OP__', op);
}

function render(key) {
  const [shape, material, frame, tint, o = {}] = PRODUCTS[key];
  const f = FRAMES[frame];
  const pts = outline(shape, o);
  const halfW = Math.max(...pts.map(([x]) => Math.abs(x)));
  const top = Math.min(...pts.map(([, y]) => y));
  const dx = GAP + halfW; // lens centre distance from the middle
  const R = path(pts, false, CX + dx);
  const L = path(pts, true, CX - dx);
  const [, , opacity] = TINTS[tint];
  const thick = material === 'acetate' ? (o.slim ? 15 : 20) : o.slim ? 4.5 : 6;
  const stroke = f.crystal ? 'url(#crystal)' : 'url(#frame)';
  const rimStroke = o.rim ? `url(#rim)` : stroke;
  const outerX = CX + dx + halfW;
  const ty = CY + top * 0.55;

  // Temples, seen from the front: short arms going back from the hinges.
  const temple = (side) => {
    const x0 = side > 0 ? outerX - 6 : 2 * CX - outerX + 6;
    const x1 = x0 + side * 58;
    const w = material === 'acetate' ? 14 : 6;
    return `<path d="M${x0},${ty - w / 2} L${x1},${ty - w / 2 - 6} L${x1},${ty + w / 2 - 4} L${x0},${ty + w / 2} Z" fill="${stroke}" ${f.crystal ? 'stroke="#b9c2c9" stroke-width="1.5"' : ''}/>`;
  };

  // Bridges.
  const by = CY + top * 0.42;
  let bridge;
  if (material === 'metal' || o.rimless) {
    bridge = `<path d="M${CX - GAP - 8},${by + 18} Q${CX},${by - 16} ${CX + GAP + 8},${by + 18}" fill="none" stroke="${stroke}" stroke-width="${o.rimless ? 5 : 7}" stroke-linecap="round"/>`;
    if (o.doubleBridge)
      bridge += `<path d="M${CX - dx},${CY + top + 6} Q${CX},${CY + top - 6} ${CX + dx},${CY + top + 6}" fill="none" stroke="${stroke}" stroke-width="5.5" stroke-linecap="round"/>`;
  } else {
    const kh = o.keyhole ? 22 : 0;
    bridge = `<path d="M${CX - GAP - 14},${by - 4} Q${CX},${by - 30 + kh} ${CX + GAP + 14},${by - 4} L${CX + GAP + 14},${by + 26} Q${CX},${by + (o.keyhole ? 6 : 2)} ${CX - GAP - 14},${by + 26} Z" fill="${stroke}"/>`;
  }

  // Nose pads for metal frames.
  const pads =
    material === 'metal'
      ? [-1, 1]
          .map(
            (s) =>
              `<ellipse cx="${CX + s * (GAP + 22)}" cy="${CY + 40}" rx="9" ry="18" fill="#ffffff" fill-opacity="0.55" stroke="#b8bec4" stroke-width="1.5"/>`,
          )
          .join('')
      : '';

  // Browline: thick acetate brow on the top half, thin metal rim below.
  let rims;
  if (shape === 'browline') {
    const browPts = pts.filter(([, y]) => y < 12);
    browPts.sort((a, b) => a[0] - b[0]);
    const brow = (m, d) =>
      'M' + browPts.map(([x, y]) => `${(m ? -x : x) + d},${y + CY}`).join('L');
    rims = `
      <path d="${R}" fill="none" stroke="${rimStroke}" stroke-width="5"/>
      <path d="${L}" fill="none" stroke="${rimStroke}" stroke-width="5"/>
      <path d="${brow(false, CX + dx)}" fill="none" stroke="${stroke}" stroke-width="${o.slim ? 22 : 28}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${brow(true, CX - dx)}" fill="none" stroke="${stroke}" stroke-width="${o.slim ? 22 : 28}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${CX - dx + 10},${CY + top + 8} L${CX + dx - 10},${CY + top + 8}" stroke="${stroke}" stroke-width="18" stroke-linecap="round"/>`;
  } else if (o.rimless) {
    rims = `<path d="${R}" fill="none" stroke="#c6ccd1" stroke-width="2"/><path d="${L}" fill="none" stroke="#c6ccd1" stroke-width="2"/>`;
  } else {
    rims = `
      <path d="${R}" fill="none" stroke="${stroke}" stroke-width="${thick}" stroke-linejoin="round"/>
      <path d="${L}" fill="none" stroke="${stroke}" stroke-width="${thick}" stroke-linejoin="round"/>
      ${f.crystal ? [R, L].map((d) => `<path d="${d}" fill="none" stroke="#7f8b93" stroke-opacity="0.7" stroke-width="${thick + 2}" stroke-linejoin="round" style="mix-blend-mode:multiply" opacity="0.35"/><path d="${d}" fill="none" stroke="#6f7c85" stroke-opacity="0.75" stroke-width="1.6" transform="translate(0,${thick / 2 - 1})"/>`).join('') : ''}`;
  }

  const rimGradient = o.rim ? FRAMES[o.rim].stops : null;
  const extraDefs = rimGradient
    ? `<defs><linearGradient id="rim" x1="0" y1="0" x2="0.15" y2="1">${rimGradient
        .map((c, i) => `<stop offset="${i / (rimGradient.length - 1)}" stop-color="${c}"/>`)
        .join('')}</linearGradient></defs>`
    : '';

  const glossPath = (m, d) => {
    const g = pts.map(([x, y]) => [x * 0.86 - 18, y * 0.86 - 16]);
    return path(g.filter(([, y]) => y < 20), m, d);
  };

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${defs(frame, tint)}${extraDefs}
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <ellipse cx="${CX}" cy="${CY + 250}" rx="${dx + halfW - 40}" ry="22" fill="#000" opacity="0.16" filter="url(#shadow)"/>
  <g filter="url(#drop)">
    ${temple(1)}${temple(-1)}
    <path d="${R}" fill="url(#tint)" fill-opacity="${opacity}"/>
    <path d="${L}" fill="url(#tint)" fill-opacity="${opacity}"/>
    <path d="${glossPath(false, CX + dx)}" fill="url(#gloss)" opacity="${tint === 'clear' ? 0.55 : 0.4}"/>
    <path d="${glossPath(true, CX - dx)}" fill="url(#gloss)" opacity="${tint === 'clear' ? 0.55 : 0.4}"/>
    ${rims}
    ${bridge}
    ${pads}
  </g>
  <text x="${W - 40}" y="${H - 36}" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="17" letter-spacing="4" fill="#a3a39e">OPTICGLASS · STUDIO RENDER</text>
</svg>`;
}

const out = process.env.OUT_DIR || new URL('../frontend/public/images/products/', import.meta.url).pathname;
const tmp = '/tmp/og-renders';
mkdirSync(tmp, { recursive: true });
const browser = await chromium.launch(process.argv[2] ? { executablePath: process.argv[2] } : {});
const page = await browser.newPage({ viewport: { width: W, height: H } });
for (const key of Object.keys(PRODUCTS)) {
  const svg = render(key);
  writeFileSync(`${tmp}/${key}.svg`, svg);
  await page.setContent(`<html><body style="margin:0">${svg}</body></html>`);
  await page.screenshot({ path: `${tmp}/${key}.png` });
  // Same file names as before: every product and the database keep their paths.
  execFileSync('convert', [`${tmp}/${key}.png`, '-strip', '-quality', '84', `${out}${key}.jpg`]);
}
await browser.close();
console.log(`${Object.keys(PRODUCTS).length} renders written to ${out}`);
