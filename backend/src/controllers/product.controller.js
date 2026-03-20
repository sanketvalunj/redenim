const Product = require('../models/Product.model')
exports.getAll = async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {}
    const products = await Product.find(filter).sort('-createdAt')
    res.json({ data: products })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
exports.getOne = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Not found' })
    res.json({ data: product })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
exports.create = async (req, res) => {
  try {
    const product = await Product.create(req.body)
    res.status(201).json({ data: product })
  } catch (e) { res.status(400).json({ message: e.message }) }
}
exports.update = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
    res.json({ data: product })
  } catch (e) { res.status(400).json({ message: e.message }) }
}
exports.remove = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    res.json({ message: 'Product deleted' })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
