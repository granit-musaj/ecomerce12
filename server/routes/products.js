const express = require('express');
const { products, getCategoryCounts } = require('../data/catalog');

const router = express.Router();

// GET categories with counts
router.get('/meta/categories', (req, res) => {
  try {
    res.json(getCategoryCounts());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET ALL PRODUCTS
router.get('/', (req, res) => {
  try {
    let result = [...products];
    const { category, subcategory, brand, q, sort, order, page = 1, limit = 200 } = req.query;

    if (q && String(q).trim()) {
      const term = String(q).trim().toLowerCase();
      result = result.filter((p) => {
        return (
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.subcategory.toLowerCase().includes(term) ||
          (p.brand && p.brand.toLowerCase().includes(term))
        );
      });
    }

    if (category) {
      result = result.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (subcategory) {
      result = result.filter(
        (p) => p.subcategory.toLowerCase() === subcategory.toLowerCase()
      );
    }

    if (brand) {
      result = result.filter(
        (p) => (p.brand || '').toLowerCase() === String(brand).toLowerCase()
      );
    }

    if (sort === 'price') {
      result.sort((a, b) =>
        order === 'desc' ? b.price - a.price : a.price - b.price
      );
    } else if (sort === 'rating') {
      result.sort((a, b) =>
        order === 'asc' ? a.rating - b.rating : b.rating - a.rating
      );
    } else {
      result.sort((a, b) => {
        if (a.category !== b.category) {
          return a.category.localeCompare(b.category);
        }
        if (a.subcategory !== b.subcategory) {
          return a.subcategory.localeCompare(b.subcategory);
        }
        return a.name.localeCompare(b.name);
      });
    }

    const limitNum = Math.min(parseInt(limit, 10) || 200, 500);
    const pageNum = parseInt(page, 10) || 1;
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedResult = result.slice(startIndex, startIndex + limitNum);

    res.json({
      data: paginatedResult,
      total: result.length,
      page: pageNum,
      limit: limitNum,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET BY CATEGORY
router.get('/category/:category', (req, res) => {
  try {
    const decoded = decodeURIComponent(req.params.category);
    const categoryProducts = products.filter(
      (p) => p.category.toLowerCase() === decoded.toLowerCase()
    );
    res.json(categoryProducts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET PRODUCT BY ID
router.get('/:id', (req, res) => {
  try {
    const product = products.find((p) => p.id == req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Produkti nuk u gjet' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
