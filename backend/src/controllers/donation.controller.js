const Donation = require('../models/Donation.model')
const User = require('../models/User.model')
exports.create = async (req, res) => {
  try {
    const donation = await Donation.create({ ...req.body, user: req.user?._id })
    // Update user donation count + membership tier
    if (req.user) {
      await User.findByIdAndUpdate(req.user._id, { $inc: { totalDonated: req.body.quantity } })
    }
    res.status(201).json({ data: donation, message: 'Donation scheduled! We will contact you soon.' })
  } catch (e) { res.status(400).json({ message: e.message }) }
}
exports.getAll = async (req, res) => {
  try {
    const donations = await Donation.find().populate('user','name email').sort('-createdAt')
    res.json({ data: donations })
  } catch (e) { res.status(500).json({ message: e.message }) }
}
exports.updateStatus = async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })
    res.json({ data: donation })
  } catch (e) { res.status(400).json({ message: e.message }) }
}
