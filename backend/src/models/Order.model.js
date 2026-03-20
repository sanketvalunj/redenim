const { Schema, model } = require('mongoose')
const OrderSchema = new Schema({
  user:    { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items:   [{ product: { type: Schema.Types.ObjectId, ref: 'Product' }, qty: Number, price: Number }],
  total:   { type: Number, required: true },
  status:  { type: String, enum: ['pending','paid','shipped','delivered','cancelled'], default: 'pending' },
  address: { line1: String, city: String, state: String, pincode: String },
}, { timestamps: true })
module.exports = model('Order', OrderSchema)
