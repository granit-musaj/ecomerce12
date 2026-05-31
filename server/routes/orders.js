const express = require('express');
const authMiddleware = require('../middleware/auth');
const { carts } = require('./cart');
const router = express.Router();

let orders = [];
let orderIdCounter = 1;

// CREATE ORDER
router.post('/', authMiddleware, (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    const userId = req.userId;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    if (!shippingAddress || !paymentMethod) {
      return res.status(400).json({ error: 'Shipping address and payment method required' });
    }

    let totalAmount = 0;
    items.forEach(item => {
      totalAmount += item.price * item.quantity;
    });

    const newOrder = {
      id: orderIdCounter++,
      userId,
      items,
      totalAmount,
      status: 'pending',
      shippingAddress,
      paymentMethod,
      createdAt: new Date()
    };

    orders.push(newOrder);

    // Clear user's cart
    if (carts[userId]) {
      carts[userId] = [];
    }

    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET USER'S ORDERS
router.get('/', authMiddleware, (req, res) => {
  try {
    const userId = req.userId;
    const userOrders = orders.filter(order => order.userId == userId);
    res.json({ orders: userOrders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ORDER BY ID
router.get('/:orderId', authMiddleware, (req, res) => {
  try {
    const order = orders.find(o => o.id == req.params.orderId);

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    if (order.userId != req.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE ORDER STATUS
router.put('/:orderId/status', authMiddleware, (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const order = orders.find(o => o.id == req.params.orderId);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = status;
    res.json({ message: 'Order status updated', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
