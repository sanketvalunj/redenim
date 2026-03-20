// Membership data served from constants; extend for DB-backed tier management
const router = require('express').Router()
router.get('/', (_, res) => res.json({ data: [
  { name: 'Thread',       min: 1,  max: 3,        discount: 10, icon: '🌱' },
  { name: 'Stitch',       min: 4,  max: 10,       discount: 20, icon: '🌿' },
  { name: 'Denim Circle', min: 11, max: null,     discount: 35, icon: '🌳' },
]}))
module.exports = router
