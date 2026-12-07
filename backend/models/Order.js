import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      default: () => `OG${Date.now()}${Math.floor(Math.random() * 1000)}`,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    items: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: [1, 'Quantity must be at least 1'],
        },
        price: {
          type: Number,
          required: true,
        },
        color: String,
        size: String,
        // Snapshot at order time: the catalogue can change, the order keeps
        // what was bought.
        name: String,
        brand: String,
        image: String,
      },
    ],
    orderNumber: { type: String, index: true },
    subtotal: { type: Number, min: 0 },
    discount: { type: Number, min: 0, default: 0 },
    shipping: { type: Number, min: 0, default: 0 },
    promoCode: String,
    totalAmount: {
      type: Number,
      required: true,
      min: [0, 'Total cannot be negative'],
    },
    status: {
      type: String,
      enum: ['pending', 'validated', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    paymentStatus: {
      type: String,
      // 'demo': order recorded by the portfolio demo, no payment taken.
      enum: ['pending', 'paid', 'failed', 'demo'],
      default: 'pending',
    },
    messages: [
      {
        from: { type: String, enum: ['admin', 'customer'], default: 'admin' },
        text: { type: String, maxlength: 1000 },
        date: { type: Date, default: Date.now },
      },
    ],
    shippingAddress: {
      firstName: String,
      lastName: String,
      street: String,
      city: String,
      postalCode: String,
      country: String,
      phone: String,
    },
  },
  {
    timestamps: true,
  }
);

orderSchema.pre('save', async function (next) {
  if (!this.orderNumber) {
    this.orderNumber = `OG${Date.now()}${Math.floor(Math.random() * 1000)}`;
  }
  next();
});

const Order = mongoose.model('Order', orderSchema);

export default Order;
