const express = require('express');
const authMiddleware = require('../middleware/auth');
const { carts } = require('./cart');
const router = express.Router();

let orders = [];
let orderIdCounter = 1;

const VALID_PAYMENT_METHODS = [
  'credit-card',
  'paypal',
  'bank-transfer',
  'cash-on-delivery',
];

function resolveOrderAfterPayment(paymentMethod) {
  const isCashOnDelivery = paymentMethod === 'cash-on-delivery';
  return {
    paymentStatus: isCashOnDelivery ? 'pending' : 'paid',
    status: 'at_post',
    paidAt: isCashOnDelivery ? null : new Date(),
    sentToPostAt: new Date(),
  };
}

// CREATE ORDER
router.post('/', authMiddleware, (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;
    const userId = req.userId;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Shporta është bosh' });
    }

    if (!shippingAddress || !paymentMethod) {
      return res.status(400).json({ error: 'Adresa e dërgesës dhe mënyra e pagesës janë të detyrueshme' });
    }

    if (!VALID_PAYMENT_METHODS.includes(paymentMethod)) {
      return res.status(400).json({ error: 'Mënyra e pagesës nuk është e vlefshme' });
    }

    let totalAmount = 0;
    items.forEach(item => {
      totalAmount += item.price * item.quantity;
    });

    const paymentState = resolveOrderAfterPayment(paymentMethod);

    const newOrder = {
      id: orderIdCounter++,
      userId,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod,
      ...paymentState,
      createdAt: new Date(),
    };

    orders.push(newOrder);

    // Clear user's cart
    if (carts[userId]) {
      carts[userId] = [];
    }

    const paymentNote =
      paymentMethod === 'cash-on-delivery'
        ? 'Porosia u dërgua tek posta. Pagesa me para në dorë kur merrni paketën.'
        : 'Pagesa u konfirmua. Porosia u dërgua automatikisht tek posta.';

    res.status(201).json({
      message: 'Porosia u krijua me sukses',
      order: newOrder,
      paymentNote,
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
      return res.status(404).json({ error: 'Porosia nuk u gjet' });
    }

    if (order.userId != req.userId) {
      return res.status(403).json({ error: 'Qasja u refuzua' });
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
    const validStatuses = ['at_post', 'pending', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Statusi nuk është i vlefshëm' });
    }

    const order = orders.find(o => o.id == req.params.orderId);
    if (!order) {
      return res.status(404).json({ error: 'Porosia nuk u gjet' });
    }

    order.status = status;
    res.json({ message: 'Statusi i porosisë u përditësua', order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
