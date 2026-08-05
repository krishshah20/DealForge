const mongoose = require('mongoose');
const Product = require('./src/models/Product');

async function checkDates() {
  await mongoose.connect('mongodb://127.0.0.1:27017/dealsniper');
  const total = await Product.countDocuments();
  const newest = await Product.findOne().sort({ lastUpdated: -1 });
  const oldest = await Product.findOne().sort({ lastUpdated: 1 });
  
  console.log('Total Products in DB:', total);
  console.log('Oldest lastUpdated:', oldest?.lastUpdated);
  console.log('Newest lastUpdated:', newest?.lastUpdated);
  console.log('Current time:', new Date());
  
  const staleThreshold = new Date(Date.now() - 48 * 3600 * 1000);
  const countRecent = await Product.countDocuments({ lastUpdated: { $gte: staleThreshold } });
  console.log('Count with lastUpdated >= 48h ago:', countRecent);
  
  process.exit(0);
}

checkDates();
