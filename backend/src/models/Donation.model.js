const { Schema, model } = require('mongoose')
const DonationSchema = new Schema({
  name:     { type: String, required: true },
  contact:  { type: String, required: true },
  city:     { type: String, required: true },
  quantity: { type: Number, required: true },
  pickup:   { type: String, enum: ['home_pickup','drop_off','courier'], required: true },
  status:   { type: String, enum: ['pending','scheduled','received','processed'], default: 'pending' },
  user:     { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true })
module.exports = model('Donation', DonationSchema)
