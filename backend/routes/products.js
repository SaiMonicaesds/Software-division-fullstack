import express from 'express';
import { Product } from '../models/Product.js';
import { Category } from '../models/Category.js';
import { Op } from 'sequelize';

const router = express.Router();

//  GET all products with pagination + search + category filter
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 5, search = '', categoryId = '' } = req.query;
    const offset = (page - 1) * limit;

    const whereCondition = {};
    if (search) {
      whereCondition.name = { [Op.iLike]: `%${search}%` };
    }
    if (categoryId) {
      whereCondition.categoryId = categoryId;
    }

    const products = await Product.findAndCountAll({
      where: whereCondition,
      include: [Category],
      limit: parseInt(limit),
      offset: parseInt(offset),
    });

    res.json({
      total: products.count,
      pages: Math.ceil(products.count / limit),
      currentPage: parseInt(page),
      products: products.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

//  ADD Product
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  UPDATE Product
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    await product.update(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  DELETE Product
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });

    await product.destroy();
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
