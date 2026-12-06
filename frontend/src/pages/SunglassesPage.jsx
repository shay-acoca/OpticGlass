import CatalogPage from '@/features/catalog/CatalogPage';

const PRESET = { type: 'sunglasses' };

// /sunglasses — the same catalogue, locked to sun frames.
const SunglassesPage = () => (
  <CatalogPage
    preset={PRESET}
    testId="sunglasses-page"
    eyebrow="Sun collection"
    title="Sunglasses"
    intro="Sun frames of the demo collection. Lens specifications are not provided: try each tint in the lens studio."
    image="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=2080&auto=format&fit=crop"
  />
);

export default SunglassesPage;
