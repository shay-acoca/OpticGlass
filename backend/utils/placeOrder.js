import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { priceOrder, findPromo } from './pricing.js';

class OrderError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const findProduct = (item) =>
  mongoose.isValidObjectId(item.productId)
    ? Product.findById(item.productId)
    : item.name && item.brand
      ? Product.findOne({ name: item.name, brand: item.brand })
      : null;

/**
 * Creates a demo order priced on the server: product prices come from the
 * database, never from the request. Stock is reserved atomically and given
 * back if any line fails. No payment is taken: paymentStatus is 'demo'.
 */
export async function placeOrder(user, { items, shippingAddress, promoCode }) {
  if (!Array.isArray(items) || items.length === 0) throw new OrderError(400, 'Your cart is empty.');
  if (items.length > 50) throw new OrderError(400, 'Too many lines in one order.');

  const lines = [];
  for (const item of items) {
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      throw new OrderError(400, 'Each quantity must be a whole number between 1 and 20.');
    }
    const product = await findProduct(item);
    if (!product) throw new OrderError(404, 'A product in your cart is no longer available.');
    lines.push({ product, quantity, color: typeof item.color === 'string' ? item.color.slice(0, 60) : undefined });
  }

  const promo = findPromo(promoCode);
  if (promoCode && !promo) throw new OrderError(400, 'This promo code does not exist.');
  if (promo?.firstOrderOnly && (await Order.exists({ user: user._id, status: { $ne: 'cancelled' } }))) {
    throw new OrderError(400, 'WELCOME20 is for a first order only.');
  }

  const reserved = [];
  try {
    for (const l of lines) {
      const r = await Product.updateOne(
        { _id: l.product._id, stock: { $gte: l.quantity } },
        { $inc: { stock: -l.quantity } },
      );
      if (r.modifiedCount !== 1) throw new OrderError(409, `Not enough stock for ${l.product.name}.`);
      reserved.push(l);
    }

    const amounts = priceOrder(lines.map((l) => ({ price: l.product.price, quantity: l.quantity })), promoCode);
    return await Order.create({
      user: user._id,
      items: lines.map((l) => ({
        product: l.product._id,
        quantity: l.quantity,
        price: l.product.price,
        color: l.color,
        name: l.product.name,
        brand: l.product.brand,
        image: l.product.images?.[0],
      })),
      subtotal: amounts.subtotal,
      discount: amounts.discount,
      shipping: amounts.shipping,
      promoCode: amounts.promoCode || undefined,
      totalAmount: amounts.total,
      status: 'validated',
      paymentStatus: 'demo',
      shippingAddress,
    });
  } catch (err) {
    await Promise.all(reserved.map((l) => Product.updateOne({ _id: l.product._id }, { $inc: { stock: l.quantity } })));
    throw err;
  }
}

/** Owner cancels an order that has not shipped; the stock is given back. */
export async function cancelOrder(user, orderId) {
  if (!mongoose.isValidObjectId(orderId)) throw new OrderError(404, 'Order not found.');
  const order = await Order.findOneAndUpdate(
    { _id: orderId, user: user._id, status: { $in: ['pending', 'validated'] } },
    { $set: { status: 'cancelled' } },
    { returnDocument: 'after' },
  );
  if (!order) {
    const exists = await Order.exists({ _id: orderId, user: user._id });
    throw new OrderError(exists ? 409 : 404, exists ? 'This order can no longer be cancelled.' : 'Order not found.');
  }
  await Promise.all(order.items.map((i) => Product.updateOne({ _id: i.product }, { $inc: { stock: i.quantity } })));
  return order;
}

export const sendOrderError = (res, err) =>
  res.status(err.status || 500).json({ success: false, message: err.status ? err.message : 'The order could not be saved. Please try again.' });
