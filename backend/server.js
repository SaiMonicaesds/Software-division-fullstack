import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { sequelize } from './db.js';
import productRoutes from './routes/products.js';
import categoryRoutes from './routes/categories.js';
import authRoutes from './routes/authroutes.js';

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

// ✅ Routes
app.use('/api/users', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

// ✅ DB Sync and Server Start
const PORT = process.env.PORT || 5000;
(async () => {
  try {
    await sequelize.sync({ alter: true });
    app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ DB connection failed', err);
  }
})();
