// Catalogue filtering, shared by /glasses and /sunglasses. Pure functions:
// every option and every count is computed from the products themselves, so
// a filter can never promise frames that do not exist.

export const TYPES = [
  { id: 'optical', label: 'Optical' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

export const GENDERS = [
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'unisex', label: 'Unisex' },
];

export const SORTS = [
  { id: 'featured', label: 'Featured' },
  { id: 'new', label: 'New arrivals' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name A–Z' },
];

// URL parameter names; "house" rather than "brand": the houses are fictional.
export const FILTER_KEYS = ['type', 'gender', 'shape', 'material', 'color', 'house', 'min', 'max', 'q'];

const title = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('-');

const count = (items, pick) => {
  const m = new Map();
  for (const it of items) for (const v of [].concat(pick(it) ?? [])) m.set(v, (m.get(v) || 0) + 1);
  return [...m.entries()].map(([id, n]) => ({ id, n }));
};

export const typeOf = (p) => (p.category === 'sunglasses' || p.category === 'soleil' ? 'sunglasses' : 'optical');

const matches = (p, f, skip) =>
  (skip === 'type' || !f.type || typeOf(p) === f.type) &&
  (skip === 'gender' || !f.gender || p.gender === f.gender) &&
  (skip === 'shape' || !f.shape || p.frameShape === f.shape) &&
  (skip === 'material' || !f.material || p.material === f.material) &&
  (skip === 'color' || !f.color || (p.colors || []).includes(f.color)) &&
  (skip === 'house' || !f.house || p.brand === f.house) &&
  (!f.min || p.price >= Number(f.min)) &&
  (!f.max || p.price <= Number(f.max)) &&
  (!f.q || `${p.name} ${p.brand}`.toLowerCase().includes(f.q.trim().toLowerCase()));

export const applyFilters = (products, f) => products.filter((p) => matches(p, f));

/**
 * Options for each facet, counted on the products that match every *other*
 * active filter: the numbers say what a click will show.
 */
export function facets(products, f) {
  const pool = (skip) => products.filter((p) => matches(p, f, skip));
  const byN = (a, b) => b.n - a.n || String(a.id).localeCompare(String(b.id));
  return {
    type: TYPES.map((t) => ({ ...t, n: pool('type').filter((p) => typeOf(p) === t.id).length })),
    gender: GENDERS.map((g) => ({ ...g, n: pool('gender').filter((p) => p.gender === g.id).length })),
    shape: count(pool('shape'), (p) => p.frameShape).sort(byN).map((o) => ({ ...o, label: title(o.id) })),
    material: count(pool('material'), (p) => p.material).sort(byN).map((o) => ({ ...o, label: o.id })),
    color: count(pool('color'), (p) => p.colors).sort(byN).map((o) => ({ ...o, label: o.id })),
    house: count(pool('house'), (p) => p.brand)
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((o) => ({ ...o, label: o.id })),
  };
}

export function sortProducts(products, sort) {
  const list = [...products];
  switch (sort) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price);
    case 'name':
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case 'new':
      return list.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    default:
      // Featured first, then new arrivals, then the catalogue order.
      return list.sort(
        (a, b) =>
          Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller)) ||
          Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)),
      );
  }
}

export const priceBounds = (products) =>
  products.length
    ? { min: Math.min(...products.map((p) => p.price)), max: Math.max(...products.map((p) => p.price)) }
    : { min: 0, max: 0 };

// Colour names of the demo catalogue → swatches.
export const SWATCH = {
  'Crystal Clear': 'linear-gradient(135deg,#f8fafc,#cbd5e1)',
  'Forest Green': '#2f5d3a',
  'Ocean Blue': '#1e5aa8',
  'Powder Pink': '#e8b4c0',
  'Midnight Black': '#111111',
  'Solar Gold': '#c9a227',
  'Lunar Silver': '#c0c4cc',
  Tortoiseshell: 'linear-gradient(135deg,#5b3a1a,#a0652a 45%,#3b2410)',
  'Earth Brown': '#6b4423',
  'Slate Grey': '#5f6b76',
};
