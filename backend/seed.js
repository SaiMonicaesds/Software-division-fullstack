import { sequelize } from './db.js';
import { Category } from './models/Category.js';
import { Product } from './models/Product.js';
import { User } from './models/User.js';
import bcrypt from 'bcrypt';

const run = async () => {
  try {
    console.log('🔄 Syncing database...');
    await sequelize.sync({ force: true });

    console.log('📦 Creating categories...');
    const categories = await Promise.all([
      Category.create({ name: 'Clothing' }),
      Category.create({ name: 'Electronics' }),
      Category.create({ name: 'Books' })
    ]);

    console.log('🛒 Creating products...');
    await Product.bulkCreate([
      { name: 'T-Shirt', price: 19.99, description: 'Comfortable cotton t-shirt', categoryId: categories[0].id },
      { name: 'Jeans', price: 49.99, description: 'Blue denim jeans', categoryId: categories[0].id },
      { name: 'Headphones', price: 89.99, description: 'Noise-cancelling headphones', categoryId: categories[1].id },
      { name: 'Smartphone', price: 699.99, description: 'Latest model smartphone', categoryId: categories[1].id },
      { name: 'Gripping Novel', price: 14.99, description: 'A gripping novel', categoryId: categories[2].id }
    ]);

    console.log('👑 Creating admin user...');
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    await User.create({
      name: 'Admin',
      email: 'admin@esds.co.in',
      password: hashedPassword,
      role: 'admin'
    });

    console.log('✅ Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err);
    process.exit(1);
  }
};

run();
