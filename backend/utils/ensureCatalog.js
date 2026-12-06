import Product from '../models/Product.js';
import Brand from '../models/Brand.js';
import { products } from '../data/products.js';
import { brandsData } from '../data/brandsData.js';
import { renames } from '../data/renames.js';

// Loads the demo catalog when the database is empty (first start on a new
// database). It never creates user accounts: the seed scripts create an admin
// whose password is in this repository, which must not exist in production.
export default async function ensureCatalog() {
  try {
    if ((await Brand.estimatedDocumentCount()) === 0) {
      await Brand.insertMany(brandsData);
      console.log(`Catalog: ${brandsData.length} brands loaded`);
    }
    if ((await Product.estimatedDocumentCount()) === 0) {
      // The data file carries string ids ("prod_1_…") that the Product schema
      // cannot store (ObjectId): let MongoDB assign them.
      await Product.insertMany(products.map(({ _id, ...product }) => product));
      console.log(`Catalog: ${products.length} products loaded`);
    } else {
      // Keep photos, descriptions, colour names, shape and material in step with
      // the data file (the shape and material now follow what each photo shows).
      // Only these catalogue fields are touched; stock, prices and anything
      // edited by an admin are left alone.
      // A product is found by its house and its name (current or former:
      // some names were duplicated and have been made unique).
      const former = (p) => [].concat(renames.find((r) => r.brand === p.brand && r.to === p.name)?.from || []);
      // Earlier versions stored invented ratings; the shop has no reviews.
      await Product.updateMany(
        { $or: [{ rating: { $exists: true } }, { reviewsCount: { $exists: true } }] },
        { $unset: { rating: '', reviewsCount: '' } },
        { strict: false },
      );
      const result = await Product.bulkWrite(products.map((p) => ({
        updateOne: {
          filter: {
            brand: p.brand,
            name: { $in: [p.name, ...former(p)] },
            $or: [
              { name: { $ne: p.name } },
              { images: { $ne: p.images } },
              { description: { $ne: p.description } },
              { colors: { $ne: p.colors } },
              { frameShape: { $ne: p.frameShape } },
              { material: { $ne: p.material } },
            ],
          },
          update: {
            $set: { name: p.name, images: p.images, description: p.description, colors: p.colors, frameShape: p.frameShape, material: p.material },
          },
        },
      })));
      if (result.modifiedCount) console.log(`Catalog: catalogue copy updated on ${result.modifiedCount} products`);
    }
  } catch (error) {
    console.error(`Catalog load failed: ${error.message}`);
  }
}
