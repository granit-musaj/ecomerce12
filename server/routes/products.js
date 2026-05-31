const express = require('express');
const router = express.Router();

// Mock products
const products = [
  {
    id: 1,
    name: 'MacBook Pro',
    price: 1299,
    description: 'Powerful laptop for professionals',
    category: 'Electronics',
    stock: 10,
    image: 'https://via.placeholder.com/300?text=MacBook+Pro',
    rating: 4.5,
    reviews: []
  },
  {
    id: 2,
    name: 'iPhone 14',
    price: 999,
    description: 'Latest Apple smartphone',
    category: 'Electronics',
    stock: 15,
    image: 'https://via.placeholder.com/300?text=iPhone+14',
    rating: 4.8,
    reviews: []
  },
  {
    id: 3,
    name: 'Sony Headphones',
    price: 349,
    description: 'Noise-cancelling wireless headphones',
    category: 'Electronics',
    stock: 20,
    image: 'https://via.placeholder.com/300?text=Sony+Headphones',
    rating: 4.3,
    reviews: []
  },
  {
    id: 4,
    name: 'iPad Pro',
    price: 1099,
    description: 'Powerful tablet for creative work',
    category: 'Electronics',
    stock: 8,
    image: 'https://via.placeholder.com/300?text=iPad+Pro',
    rating: 4.7,
    reviews: []
  },
  {
    id: 5,
    name: 'Apple Watch',
    price: 399,
    description: 'Smart watch with health features',
    category: 'Electronics',
    stock: 12,
    image: 'https://via.placeholder.com/300?text=Apple+Watch',
    rating: 4.4,
    reviews: []
  },
  {
    id: 6,
    name: 'Casual T-Shirt',
    price: 29,
    description: 'Comfortable cotton t-shirt',
    category: 'Clothing',
    stock: 50,
    image: 'https://via.placeholder.com/300?text=T-Shirt',
    rating: 4.2,
    reviews: []
  },
  {
    id: 7,
    name: 'Denim Jeans',
    price: 79,
    description: 'Classic blue denim jeans',
    category: 'Clothing',
    stock: 35,
    image: 'https://via.placeholder.com/300?text=Denim+Jeans',
    rating: 4.5,
    reviews: []
  },
  {
    id: 8,
    name: 'Winter Jacket',
    price: 159,
    description: 'Warm and stylish winter jacket',
    category: 'Clothing',
    stock: 20,
    image: 'https://via.placeholder.com/300?text=Winter+Jacket',
    rating: 4.6,
    reviews: []
  },
  {
    id: 9,
    name: 'Sports Shoes',
    price: 99,
    description: 'Comfortable athletic shoes',
    category: 'Clothing',
    stock: 40,
    image: 'https://via.placeholder.com/300?text=Sports+Shoes',
    rating: 4.4,
    reviews: []
  },
  {
    id: 10,
    name: 'Beanie Hat',
    price: 25,
    description: 'Cozy wool beanie hat',
    category: 'Clothing',
    stock: 60,
    image: 'https://via.placeholder.com/300?text=Beanie',
    rating: 4.1,
    reviews: []
  },
  {
    id: 11,
    name: 'JavaScript Guide',
    price: 45,
    description: 'Complete guide to JavaScript programming',
    category: 'Books',
    stock: 25,
    image: 'https://via.placeholder.com/300?text=JavaScript+Book',
    rating: 4.7,
    reviews: []
  },
  {
    id: 12,
    name: 'React Mastery',
    price: 55,
    description: 'Learn React from basics to advanced',
    category: 'Books',
    stock: 30,
    image: 'https://via.placeholder.com/300?text=React+Book',
    rating: 4.8,
    reviews: []
  },
  {
    id: 13,
    name: 'Node.js Handbook',
    price: 50,
    description: 'Complete Node.js development guide',
    category: 'Books',
    stock: 22,
    image: 'https://via.placeholder.com/300?text=Node+Book',
    rating: 4.6,
    reviews: []
  },
  {
    id: 14,
    name: 'Web Design Essentials',
    price: 48,
    description: 'Modern web design principles and practices',
    category: 'Books',
    stock: 18,
    image: 'https://via.placeholder.com/300?text=Design+Book',
    rating: 4.5,
    reviews: []
  },
  {
    id: 15,
    name: 'HTML & CSS Pro',
    price: 42,
    description: 'Master HTML and CSS for web development',
    category: 'Books',
    stock: 28,
    image: 'https://via.placeholder.com/300?text=HTML+CSS+Book',
    rating: 4.4,
    reviews: []
  }
];

// GET ALL PRODUCTS
router.get('/', (req, res) => {
  try {
    let result = [...products];
    const { category, sort, order, page = 1, limit = 10 } = req.query;

    if (category) {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (sort === 'price') {
      result.sort((a, b) => order === 'desc' ? b.price - a.price : a.price - b.price);
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + parseInt(limit);
    const paginatedResult = result.slice(startIndex, endIndex);

    res.json({
      data: paginatedResult,
      total: result.length,
      page: parseInt(page),
      limit: parseInt(limit)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET BY CATEGORY
router.get('/category/:category', (req, res) => {
  try {
    const categoryProducts = products.filter(p =>
      p.category.toLowerCase() === req.params.category.toLowerCase()
    );
    res.json(categoryProducts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET PRODUCT BY ID
router.get('/:id', (req, res) => {
  try {
    const product = products.find(p => p.id == req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
