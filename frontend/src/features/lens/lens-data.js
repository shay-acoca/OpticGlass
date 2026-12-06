// "Through the Lens" — environments and lens tints.
//
// This is an aesthetic simulation made with CSS colour layers. It does not
// reproduce optical correction, polarisation, UV protection or any measured
// lens property. The UI says so wherever it is shown.

export const ENVIRONMENTS = [
  { id: 'beach', label: 'Sunny beach', src: '/images/lens/beach.webp', small: '/images/lens/beach-800.webp' },
  { id: 'city', label: 'Modern city', src: '/images/lens/city.webp', small: '/images/lens/city-800.webp' },
  { id: 'mountain', label: 'Mountain', src: '/images/lens/mountain.webp', small: '/images/lens/mountain-800.webp' },
  { id: 'paris', label: 'Paris street', src: '/images/lens/paris.webp', small: '/images/lens/paris-800.webp' },
  { id: 'mediterranean', label: 'Mediterranean', src: '/images/lens/mediterranean.webp', small: '/images/lens/mediterranean-800.webp' },
  { id: 'road', label: 'Daytime drive', src: '/images/lens/road.webp', small: '/images/lens/road-800.webp' },
];

// overlay: colour multiplied over the scene; filter: small CSS adjustment.
export const TINTS = [
  { id: 'clear', label: 'Clear', swatch: 'linear-gradient(135deg,#f5f5f0,#d9dde3)', overlay: '#ffffff', opacity: 0, filter: 'none' },
  { id: 'graphite', label: 'Graphite', swatch: '#3a3e44', overlay: '#2f3338', opacity: 0.55, filter: 'saturate(0.9) contrast(1.05)' },
  { id: 'champagne', label: 'Champagne', swatch: '#d9b26f', overlay: '#e0b973', opacity: 0.32, filter: 'sepia(0.15) brightness(1.04)' },
  { id: 'brown', label: 'Brown', swatch: '#7a4a24', overlay: '#7a4a24', opacity: 0.45, filter: 'contrast(1.12) saturate(1.1)' },
  { id: 'blue', label: 'Blue', swatch: '#3a6db3', overlay: '#3a6db3', opacity: 0.32, filter: 'saturate(0.95)' },
  { id: 'green', label: 'Green', swatch: '#4b6a45', overlay: '#4b6a45', opacity: 0.45, filter: 'contrast(1.06) saturate(0.9)' },
  { id: 'rose', label: 'Rose', swatch: '#e58ea3', overlay: '#e58ea3', opacity: 0.28, filter: 'brightness(1.05) saturate(1.05)' },
  {
    id: 'mirror',
    label: 'Mirror',
    swatch: 'linear-gradient(135deg,#dfe7f1,#7d8897 45%,#f4f6f9 55%,#5d6673)',
    overlay: '#3a3f47',
    opacity: 0.48,
    filter: 'saturate(0.92)',
    note: 'A mirror coating mostly changes how the lens looks from outside; seen through it, the view is close to grey.',
  },
  {
    id: 'gradient',
    label: 'Gradient',
    swatch: 'linear-gradient(180deg,#2c2f35,#c9ced6)',
    overlay: '#2f3338',
    opacity: 0,
    gradient: true,
    filter: 'none',
  },
];

export const DISCLAIMER =
  'Aesthetic simulation only. It does not reproduce optical correction, polarisation, UV protection or the performance of a real lens.';

export const findEnv = (id) => ENVIRONMENTS.find((e) => e.id === id) || ENVIRONMENTS[0];
export const findTint = (id) => TINTS.find((t) => t.id === id) || TINTS[1];
