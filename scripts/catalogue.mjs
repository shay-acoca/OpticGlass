// The demo catalogue: one entry per photographed frame.
//
// Every product is a real frame seen in a freely licensed photo (Wikimedia
// Commons or Unsplash, listed in brand-photos.json). The brand is the one the
// photo shows (logo on the frame or case, or the file's own title); shape,
// material, colours and lenses are what the photo shows. Nothing else is
// claimed: no model numbers that the source does not give, no lens specs.
//
// Prices are DEMO prices chosen for this portfolio, not the brands' prices.
// OpticGlass is not affiliated with any of these brands and sells nothing.
//
// Run `node scripts/build-catalogue.mjs` after editing.

export const CATALOGUE_VERSION = '2026-12-07-real-brands';

// [photo keys], brand, name, category, shape, material, colours, lenses, gender, demo price, stock, options
export const ENTRIES = [
  [['W0'], 'Ray-Ban', 'Ray-Ban Wayfarer Black', 'sunglasses', 'square', 'Acetate', ['Black'], 'green', 'unisex', 690, 24],
  [['U0'], 'Ray-Ban', 'Ray-Ban Wayfarer Matte Black', 'sunglasses', 'square', 'Acetate', ['Black'], 'dark grey', 'unisex', 690, 18],
  [['W7', 'W8'], 'Ray-Ban', 'Ray-Ban New Wayfarer Gradient', 'sunglasses', 'square', 'Acetate', ['Black', 'Clear'], 'grey gradient', 'unisex', 650, 20, { title: 'New Wayfarer' }],
  [['U1'], 'Ray-Ban', 'Ray-Ban Square Black Gradient', 'sunglasses', 'square', 'Acetate', ['Black'], 'grey gradient', 'unisex', 620, 12],
  [['W30'], 'Ray-Ban', 'Ray-Ban Folding Black', 'sunglasses', 'square', 'Acetate', ['Black'], 'green', 'unisex', 720, 9],
  [['W3', 'W4'], 'Ray-Ban', 'Ray-Ban Browline Black & Gold', 'sunglasses', 'browline', 'Acetate', ['Black', 'Gold'], 'green', 'unisex', 740, 16],
  [['W28'], 'Ray-Ban', 'Ray-Ban Clubmaster Havana', 'sunglasses', 'browline', 'Acetate', ['Tortoiseshell', 'Gold'], 'green', 'unisex', 720, 14, { title: 'Clubmaster 3016' }],
  [['W34'], 'Ray-Ban', 'Ray-Ban Clubround Black', 'sunglasses', 'round', 'Acetate', ['Black'], 'green', 'unisex', 720, 11, { title: 'Clubround' }],
  [['W31'], 'Ray-Ban', 'Ray-Ban Round Havana', 'sunglasses', 'round', 'Acetate', ['Tortoiseshell'], 'brown', 'unisex', 690, 13],
  [['W14'], 'Ray-Ban', 'Ray-Ban Aviator Gunmetal', 'sunglasses', 'aviator', 'Metal', ['Gunmetal'], 'green', 'unisex', 690, 22, { title: 'Aviator' }],
  [['W19'], 'Ray-Ban', 'Ray-Ban Aviator Shooter', 'sunglasses', 'aviator', 'Metal', ['Gold'], 'green', 'unisex', 760, 10, { title: 'Aviator Shooter RB3139' }],
  [['W20'], 'Ray-Ban', 'Ray-Ban Outdoorsman Brown', 'sunglasses', 'aviator', 'Metal', ['Gold'], 'brown', 'unisex', 760, 8, { title: 'Outdoorsman' }],
  [['W22'], 'Ray-Ban', 'Ray-Ban Leathers Outdoorsman II', 'sunglasses', 'aviator', 'Metal', ['Gold', 'Brown'], 'green', 'unisex', 890, 4, { title: 'Leathers Outdoorsman II (Bausch & Lomb era)' }],
  [['W23'], 'Ray-Ban', 'Ray-Ban Outdoorsman Round', 'sunglasses', 'round', 'Metal', ['Gold'], 'green', 'unisex', 890, 5, { title: 'Outdoorsman Round (Bausch & Lomb era)' }],
  [['W1'], 'Ray-Ban', 'Ray-Ban Optical Rectangle Black', 'optical', 'rectangular', 'Acetate', ['Black'], 'clear', 'unisex', 520, 19],
  [['W2'], 'Ray-Ban', 'Ray-Ban Wayfarer Optical RB5121', 'optical', 'square', 'Acetate', ['Black'], 'clear', 'unisex', 540, 15, { title: 'Classic Wayfarer RB5121' }],
  [['W5', 'W6'], 'Ray-Ban', 'Ray-Ban Round Metal Optical', 'optical', 'round', 'Metal', ['Black'], 'clear', 'unisex', 560, 17],
  [['W36'], 'Persol', 'Persol Folding Havana', 'sunglasses', 'square', 'Acetate', ['Tortoiseshell'], 'blue', 'unisex', 1190, 7],
  [['W37'], 'Persol', 'Persol 714 Light Havana', 'sunglasses', 'square', 'Acetate', ['Tortoiseshell'], 'blue-grey', 'unisex', 1190, 6, { title: '714 (folding)' }],
  [['W21'], 'American Optical', 'American Optical Original Pilot', 'sunglasses', 'aviator', 'Metal', ['Silver'], 'grey', 'unisex', 990, 9, { title: 'Original Pilot' }],
  [['W61'], 'American Optical', 'American Optical AN6531', 'sunglasses', 'aviator', 'Metal', ['Silver'], 'light green', 'unisex', 940, 5, { title: 'AN6531' }],
  [['W62'], 'Versace', 'Versace Rimless Violet Gradient', 'sunglasses', 'rectangular', 'Metal', ['Gold'], 'violet gradient', 'women', 1490, 6],
  [['U15', 'U16'], 'Gucci', 'Gucci Double-Bridge Gold', 'sunglasses', 'geometric', 'Metal', ['Gold'], 'green', 'unisex', 1690, 5, { brandNote: 'Brand taken from the Gucci pouch in the photo.' }],
  [['U18'], 'Prada', 'Prada Black Rectangle', 'sunglasses', 'rectangular', 'Acetate', ['Black'], 'dark grey', 'unisex', 1590, 6],
  [['B5'], 'Warby Parker', 'Warby Parker Blue Havana Optical', 'optical', 'rectangular', 'Acetate', ['Blue'], 'clear', 'unisex', 450, 12],
  [['B9'], 'Emporio Armani', 'Emporio Armani Gunmetal Optical', 'optical', 'rectangular', 'Metal', ['Gunmetal'], 'clear', 'unisex', 690, 10],
  [['B7'], 'Polaroid', 'Polaroid Wrap Black', 'sunglasses', 'rectangular', 'Plastic', ['Black'], 'dark grey', 'unisex', 290, 25],
  [['B33'], 'Costa', 'Costa Sport White Blue Mirror', 'sunglasses', 'rectangular', 'Plastic', ['White'], 'blue mirror', 'unisex', 890, 8],
  [['B34'], 'Costa', 'Costa Caldera Blue Mirror', 'sunglasses', 'square', 'Plastic', ['Grey'], 'blue mirror', 'unisex', 890, 9, { title: 'Caldera' }],
];

export const BRANDS = {
  'Ray-Ban': { country: 'USA', founded: 1937, description: 'American eyewear brand founded in 1937, known for the Aviator and the Wayfarer.' },
  Persol: { country: 'Italy', founded: 1917, description: 'Italian eyewear brand from Turin, known for its folding frames.' },
  'American Optical': { country: 'USA', founded: 1833, description: 'American optical company; its Original Pilot was designed for military pilots.' },
  Versace: { country: 'Italy', founded: 1978, description: 'Italian fashion house founded in Milan in 1978.' },
  Gucci: { country: 'Italy', founded: 1921, description: 'Italian fashion house founded in Florence in 1921.' },
  Prada: { country: 'Italy', founded: 1913, description: 'Italian fashion house founded in Milan in 1913.' },
  'Warby Parker': { country: 'USA', founded: 2010, description: 'American eyewear company founded in New York in 2010.' },
  'Emporio Armani': { country: 'Italy', founded: 1981, description: 'Ready-to-wear line of Giorgio Armani, launched in Milan in 1981.' },
  Polaroid: { country: 'USA', founded: 1937, description: 'American company founded by Edwin Land in 1937, known for polarising filters.' },
  Costa: { country: 'USA', founded: 1983, description: 'American sunglasses brand founded in Florida in 1983, made for the sea.' },
};

export const LICENSE_URLS = {
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 2.5': 'https://creativecommons.org/licenses/by/2.5/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'Unsplash License': 'https://unsplash.com/license',
};
