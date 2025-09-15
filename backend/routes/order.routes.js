const express = require('express');
const router = express.Router();
const Order = require('../models/order.model');
const Product = require('../models/product.model');

// --- CREATE an Order ---
// METHOD: POST, PATH: /api/orders
router.post('/', async (req, res) => {
  try {
    const { userId, productIds } = req.body;

    // Validation: Ensure required fields are present and valid.
    if (!userId || !productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({ message: 'userId and a non-empty productIds array are required.' });
    }

    // Server-side calculation of total amount for data integrity.
    const products = await Product.find({ '_id': { $in: productIds } });
    if (products.length !== productIds.length) {
      return res.status(404).json({ message: 'One or more products not found.' });
    }
    const totalAmount = products.reduce((sum, product) => sum + product.price, 0);

    const newOrder = new Order({
      userId,
      productIds,
      totalAmount
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);

  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
});

// --- RETRIEVE all Orders (with optional filtering by userId) ---
// METHOD: GET, PATH: /api/orders OR /api/orders?userId=1
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.userId) {
      filter.userId = req.query.userId;
    }
    const orders = await Order.find(filter).sort({ createdAt: -1 }); // Sort newest first
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving orders', error: error.message });
  }
});

// --- RETRIEVE a single Order by ID ---
// METHOD: GET, PATH: /api/orders/:id
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('productIds'); // Populate replaces IDs with full product documents

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(order);

  } catch (error) {
    res.status(500).json({ message: 'Error retrieving order', error: error.message });
  }
});

// --- UPDATE an Order ---
// METHOD: PUT, PATH: /api/orders/:id
router.put('/:id', async (req, res) => {
  try {
    const { productIds } = req.body;

    if (!productIds || !Array.isArray(productIds) || productIds.length === 0) {
      return res.status(400).json({ message: 'A non-empty productIds array is required for an update.' });
    }

    const products = await Product.find({ '_id': { $in: productIds } });
    if (products.length !== productIds.length) {
      return res.status(404).json({ message: 'One or more products not found for update.' });
    }
    const totalAmount = products.reduce((sum, product) => sum + product.price, 0);

    const updatedOrderData = { productIds, totalAmount };
    const updatedOrder = await Order.findByIdAndUpdate(req.params.id, updatedOrderData, { new: true });

    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json(updatedOrder);

  } catch (error) {
    res.status(500).json({ message: 'Error updating order', error: error.message });
  }
});

// --- DELETE an Order ---
// METHOD: DELETE, PATH: /api/orders/:id
router.delete('/:id', async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.status(200).json({ message: 'Order deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Error deleting order', error: error.message });
  }
});

module.exports = router;