// Load environment variables from .env file
require('dotenv').config()

// External modules
const express = require('express')
const fileUpload=require('express-fileupload')
const app = express()

// Internal modules
const constants = require('./constants/backend') // server constants
const db = require('./config/config')            // Sequelize database config
const userRouter = require('./router/user-router')
const orderRouter = require('./router/order-router')
const productRouter = require('./router/product-router')
const { errorHandler } = require('./middleware/error-handling')

// Server port from constants
const PORT = constants.SERVER_PORT

// Middleware to parse JSON bodies
app.use(express.json())

app.use(fileUpload({
  limits: { fileSize: 50 * 1024 * 1024 },
}));

// Test database connection
db.sequelize.authenticate()
    .then(() => console.log('Database Connected'))
    .catch(() => console.log('Database Not Connected'))

// Mount routers
app.use('/users', userRouter)        // User routes
app.use('/orders', orderRouter)      // Order routes
app.use('/products', productRouter)  // Product routes

// Global error handling middleware
app.use(errorHandler)

// Start the server
app.listen(PORT, () => {
   console.log(`🚀 Server started successfully! Listening at: http://localhost:${PORT}`)
})
