import Order from '../models/Order.js';
import { placeOrder, cancelOrder, sendOrderError } from '../utils/placeOrder.js';

export const createOrder = async (req, res) => {
  try {
    const order = await placeOrder(req.user, req.body);
    await order.populate('items.product');
    res.status(201).json({ success: true, message: 'Demo order recorded. No payment was taken.', data: order });
  } catch (error) {
    sendOrderError(res, error);
  }
};

export const cancelMyOrder = async (req, res) => {
  try {
    const order = await cancelOrder(req.user, req.params.id);
    res.status(200).json({ success: true, message: 'Order cancelled.', data: order });
  } catch (error) {
    sendOrderError(res, error);
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found.',
      });
    }

    if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not allowed.',
      });
    }

    res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
