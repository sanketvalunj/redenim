const router = require('express').Router()
const ctrl   = require('../controllers/donation.controller')
const { protect, adminOnly } = require('../middleware/auth.middleware')
router.post('/',          ctrl.create)        // public — anyone can donate
router.get('/',           protect, adminOnly, ctrl.getAll)
router.put('/:id/status', protect, adminOnly, ctrl.updateStatus)
module.exports = router
