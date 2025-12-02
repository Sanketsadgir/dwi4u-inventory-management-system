#!/usr/bin/env node

const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');
const Sale = require('./models/Sale');

const SAMPLE_PRODUCTS = [
  {
    name: 'Laptop',
    price: 79999,
    stock: 10,
    category: 'Electronics',
    description: 'High-performance laptop for professionals'
  },
  {
    name: 'Mouse',
    price: 2499,
    stock: 50,
    category: 'Electronics',
    description: 'Ergonomic wireless mouse'
  },
  {
    name: 'Keyboard',
    price: 5999,
    stock: 30,
    category: 'Electronics',
    description: 'Mechanical keyboard with backlight'
  },
  {
    name: 'Notebook',
    price: 499,
    stock: 3,
    category: 'Office Supplies',
    description: 'Premium quality notebook'
  },
  {
    name: 'Pen Set',
    price: 999,
    stock: 100,
    category: 'Office Supplies',
    description: 'Set of 10 professional pens'
  },
  {
    name: 'Desk Lamp',
    price: 3499,
    stock: 15,
    category: 'Office Supplies',
    description: 'LED desk lamp with adjustable brightness'
  },
  {
    name: 'JavaScript Guide',
    price: 2799,
    stock: 25,
    category: 'Books',
    description: 'Complete guide to JavaScript programming'
  },
  {
    name: 'Python Programming',
    price: 3199,
    stock: 8,
    category: 'Books',
    description: 'Master Python from basics to advanced'
  },
  {
    name: 'Web Development',
    price: 3599,
    stock: 12,
    category: 'Books',
    description: 'Full stack web development guide'
  }
];

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/inventory_db', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ MongoDB connected successfully');
    return true;
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    return false;
  }
}

async function insertSampleProducts() {
  try {
    const existingProducts = await Product.countDocuments();
    if (existingProducts > 0) {
      console.log('⚠️  Database already contains products. Skipping sample data insertion.');
      return;
    }

    await Product.insertMany(SAMPLE_PRODUCTS);
    console.log('✅ Sample products inserted successfully');
    console.log(`   Added ${SAMPLE_PRODUCTS.length} products`);
  } catch (error) {
    console.error('❌ Error inserting sample products:', error.message);
  }
}

async function displayDatabaseStats() {
  try {
    const productCount = await Product.countDocuments();
    const saleCount = await Sale.countDocuments();
    const categories = await Product.distinct('category');

    console.log('\n📊 Database Statistics:');
    console.log(`   Total Products: ${productCount}`);
    console.log(`   Total Sales: ${saleCount}`);
    console.log(`   Categories: ${categories.join(', ') || 'None'}`);
  } catch (error) {
    console.error('❌ Error getting statistics:', error.message);
  }
}

async function setup() {
  console.log('🚀 Initializing Inventory Management System...\n');

  const connected = await connectDB();
  if (!connected) {
    process.exit(1);
  }

  await insertSampleProducts();
  await displayDatabaseStats();

  console.log('\n✨ Setup complete! You can now start the server.');
  console.log('   Run: npm run dev');

  mongoose.connection.close();
}

setup().catch(console.error);
