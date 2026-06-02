const express = require('express');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Mock cart storage: { userId: [{ productId, quantity, price }] }
let carts = {};

// GET CART
router.get('/', authMiddleware, (req, res) => {
  try {
    const userId = req.userId;
    const cart = carts[userId] || [];
    res.json({ items: cart });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ADD TO CART
router.post('/', authMiddleware, (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.userId;

    if (!productId || !quantity) {
      return res.status(400).json({ error: 'Produkti dhe sasia janë të detyrueshme' });
    }

    if (!carts[userId]) {
      carts[userId] = [];
    }

    const existingItem = carts[userId].find(item => item.productId == productId);
    if (existingItem) {
      existingItem.quantity += parseInt(quantity);
    } else {
      carts[userId].push({
        productId: parseInt(productId),
        quantity: parseInt(quantity),
        addedAt: new Date()
      });
    }

    res.json({ items: carts[userId], message: 'Artikulli u shtua në shportë' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE CART ITEM
router.put('/:productId', authMiddleware, (req, res) => {
  try {
    const { quantity } = req.body;
    const userId = req.userId;
    const productId = req.params.productId;

    if (!carts[userId]) {
      return res.status(404).json({ error: 'Shporta nuk u gjet' });
    }

    const item = carts[userId].find(item => item.productId == productId);
    if (!item) {
      return res.status(404).json({ error: 'Artikulli nuk është në shportë' });
    }

    if (quantity <= 0) {
      carts[userId] = carts[userId].filter(item => item.productId != productId);
    } else {
      item.quantity = parseInt(quantity);
    }

    res.json({ items: carts[userId], message: 'Shporta u përditësua' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// REMOVE FROM CART
router.delete('/:productId', authMiddleware, (req, res) => {
  try {
    const userId = req.userId;
    const productId = req.params.productId;

    if (!carts[userId]) {
      return res.status(404).json({ error: 'Shporta nuk u gjet' });
    }

    carts[userId] = carts[userId].filter(item => item.productId != productId);
    res.json({ items: carts[userId], message: 'Artikulli u hoq nga shporta' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CLEAR CART
router.delete('/', authMiddleware, (req, res) => {
  try {
    const userId = req.userId;
    carts[userId] = [];
    res.json({ items: [], message: 'Shporta u zbraz' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
module.exports.carts = carts;
