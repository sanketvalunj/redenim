const Order = require('../models/Order.model')
exports.create = async (req, res) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user._id })
    res.status(201).json({ data: order })
  } catch (e) { res.status(400).json({ message: e.message }) }
}
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate('items.product').sort('-createdAt')
    res.json({ data: orders })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
