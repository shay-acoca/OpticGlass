import Product from '../models/Product.js';
import Brand from '../models/Brand.js';
import { products } from '../data/products.js';
import { brandsData } from '../data/brandsData.js';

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
      // Keep photos, descriptions and colour names in step with the data file.
      // Only these catalogue fields are touched; stock, prices and anything
      // edited by an admin are left alone.
      const result = await Product.bulkWrite(products.map((p) => ({
        updateOne: {
          filter: { name: p.name, $or: [{ images: { $ne: p.images } }, { description: { $ne: p.description } }, { colors: { $ne: p.colors } }] },
          update: { $set: { images: p.images, description: p.description, colors: p.colors } },
        },
      })));
      if (result.modifiedCount) console.log(`Catalog: catalogue copy updated on ${result.modifiedCount} products`);
    }
  } catch (error) {
    console.error(`Catalog load failed: ${error.message}`);
  }
}
