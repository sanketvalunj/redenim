const { Schema, model } = require('mongoose')
const ProductSchema = new Schema({
  name:     { type: String, required: true },
  desc:     { type: String, required: true },
  price:    { type: Number, required: true },
  category: { type: String, enum: ['curtain','bag','pouch','jeans'], required: true },
  icon:     { type: String, default: '👖' },
  badge:    String,
  images:   [String],
  stock:    { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
}, { timestamps: true })
module.exports = model('Product', ProductSchema)
