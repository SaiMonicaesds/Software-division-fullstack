import express from 'express';
import { Category } from '../models/Category.js';
import { Product } from '../models/Product.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const cats = await Category.findAll();
  res.json(cats);
});

router.post('/', async (req, res) => {
  try {
    const c = await Category.create(req.body);
    res.json(c);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id/products', async (req, res) => {
  const cat = await Category.findByPk(req.params.id, { include: Product });
  if (!cat) return res.status(404).json({ error: 'Not found' });
  res.json(cat.Products);
});

export default router;
