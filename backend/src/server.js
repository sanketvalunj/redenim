const express = require('express')
const cors    = require('cors')
const helmet  = require('helmet')
const morgan  = require('morgan')
require('dotenv').config()
const connectDB = require('./config/db')

// Routes
const authRoutes       = require('./routes/auth.routes')
const productRoutes    = require('./routes/product.routes')
const donationRoutes   = require('./routes/donation.routes')
const membershipRoutes = require('./routes/membership.routes')
const orderRoutes      = require('./routes/order.routes')
const contactRoutes    = require('./routes/contact.routes')

const app = express()
connectDB()

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }))
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth',        authRoutes)
app.use('/api/products',    productRoutes)
app.use('/api/donations',   donationRoutes)
app.use('/api/memberships', membershipRoutes)
app.use('/api/orders',      orderRoutes)
app.use('/api/contact',     contactRoutes)
app.use('/uploads', express.static('uploads'))

app.get('/api/health', (_, res) => res.json({ status: 'ReDenim API running 🧵' }))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
