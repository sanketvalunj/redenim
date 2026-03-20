// Run: npm run seed  — populates DB with sample products
require('dotenv').config()
const mongoose = require('mongoose')
const Product  = require('../models/Product.model')
const products = [
  { name:'Heritage Noise Curtains', desc:'Dense denim panels. Reduce noise by 30%.', price:2499, category:'curtain', icon:'🪟', badge:'Bestseller', stock:20 },
  { name:'Patchwork Curtain Set',   desc:'Colourful patchwork of varied denim shades.', price:1999, category:'curtain', icon:'🎨', badge:'New', stock:15 },
  { name:'Market Tote Bag',         desc:'Sturdy tote from heavy-duty jeans.',         price:799,  category:'bag',     icon:'👜', badge:'Eco-Pick', stock:40 },
  { name:'Mini Crossbody Bag',      desc:'Chic crossbody from denim offcuts.',          price:1199, category:'bag',     icon:'👝', stock:25 },
  { name:'Zipper Pouch Set (3)',     desc:'Three sizes — travel, stationery, cosmetics.',price:549,  category:'pouch',   icon:'💼', badge:'Bundle', stock:60 },
  { name:'Coin Wallet Pouch',        desc:'Compact denim wallet, antique brass snap.',   price:299,  category:'pouch',   icon:'🪙', stock:80 },
  { name:'Reworked Skinny Jeans',    desc:'Re-cut & re-stitched with artisan details.',  price:1699, category:'jeans',   icon:'👖', badge:'Artisan', stock:10 },
  { name:'Patched Wide-Leg Jeans',   desc:'Bold patchwork — every pair is unique.',      price:2199, category:'jeans',   icon:'🌀', badge:'One-of-a-kind', stock:8 },
]
mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Product.deleteMany()
  await Product.insertMany(products)
  console.log('✅ Seeded products'); process.exit()
})
