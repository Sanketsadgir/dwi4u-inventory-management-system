const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');
const Sale = require('./models/Sale');

async function resetDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/inventory_db');
    console.log('🔄 Clearing database...');
    
    await Product.deleteMany({});
    await Sale.deleteMany({});
    
    console.log('✅ Database cleared successfully');
    console.log('Now run: node setup.js');
    
    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error clearing database:', error.message);
    process.exit(1);
  }
}

resetDatabase();
