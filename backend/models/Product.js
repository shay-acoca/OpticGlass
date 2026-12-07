import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    brand: {
      type: String,
      required: [true, 'House is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    originalPrice: {
      type: Number,
      min: [0, 'Original price cannot be negative'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Solaire', 'Sport', 'Luxe', 'Enfant', 'Vue', 'vue', 'soleil', 'sport', 'vintage', 'sunglasses', 'optical'],
    },
    type: {
      type: String,
    },
    frameShape: {
      type: String,
    },
    gender: {
      type: String,
      enum: ['Homme', 'Femme', 'Mixte', 'Enfant', 'men', 'women', 'unisex'],
      default: 'Mixte',
    },
    season: {
      type: String,
    },
    colors: {
      type: [String],
      default: [],
    },
    material: {
      type: String,
    },
    lens: {
      type: String,
    },
    // Credit of the freely licensed photo (Wikimedia Commons or Unsplash).
    photo: {
      author: String,
      license: String,
      licenseUrl: String,
      source: String,
      page: String,
    },
    thumb: String,
    sourceTitle: String,
    brandNote: String,
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    shortDescription: {
      type: String,
    },
    features: {
      type: [String],
      default: [],
    },
    specifications: {
      largeurVerres: String,
      hauteurVerres: String,
      pont: String,
      branches: String,
      poids: String,
    },
    images: {
      type: [String],
      default: [],
    },
    stock: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    isNewArrival: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isBestseller: {
      type: Boolean,
      default: false,
    },
    discount: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    // No rating fields: the demo shop has no customer reviews to show.
    sku: {
      type: String,
      unique: true,
      sparse: true,
    },
    warranty: {
      type: String,
      default: '2 ans',
    },
    madeIn: {
      type: String,
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

productSchema.index({ name: 'text', brand: 'text', description: 'text', tags: 'text' });
productSchema.index({ brand: 1 });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });
productSchema.index({ type: 1 });
productSchema.index({ gender: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
