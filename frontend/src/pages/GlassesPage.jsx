import CatalogPage from '@/features/catalog/CatalogPage';

// /glasses — the whole demo collection, optical and sun.
const GlassesPage = () => (
  <CatalogPage
    testId="glasses-page"
    eyebrow="The collection"
    title="Every frame, one place"
    intro="Real frames from Ray-Ban, Persol, Prada, Gucci and more, photographed and credited. Filter by type, shape, material, colour or price: the counts update with each choice."
    image="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?q=80&w=2070&auto=format&fit=crop"
  />
);

export default GlassesPage;
