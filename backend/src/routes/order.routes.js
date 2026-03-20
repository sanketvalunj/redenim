const router = require('express').Router()
const ctrl   = require('../controllers/order.controller')
const { protect } = require('../middleware/auth.middleware')
router.post('/', protect, ctrl.create)
router.get('/mine', protect, ctrl.getMyOrders)
module.exports = router
