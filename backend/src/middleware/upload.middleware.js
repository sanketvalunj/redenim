const multer = require('multer')
const path   = require('path')
const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, 'uploads/products'),
  filename:    (_, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
})
const fileFilter = (_, file, cb) =>
  file.mimetype.startsWith('image/') ? cb(null, true) : cb(new Error('Images only'), false)
module.exports = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } })
