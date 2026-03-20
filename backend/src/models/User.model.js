const { Schema, model } = require('mongoose')
const bcrypt = require('bcryptjs')
const UserSchema = new Schema({
  name:       { type: String, required: true },
  email:      { type: String, required: true, unique: true, lowercase: true },
  password:   { type: String, required: true, select: false },
  role:       { type: String, enum: ['user','admin'], default: 'user' },
  membership: { type: String, enum: ['none','thread','stitch','denim_circle'], default: 'none' },
  totalDonated: { type: Number, default: 0 }, // pairs donated
  coupons:    [{ code: String, discount: Number, used: Boolean }],
}, { timestamps: true })
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})
UserSchema.methods.comparePassword = function(plain) { return bcrypt.compare(plain, this.password) }
module.exports = model('User', UserSchema)
