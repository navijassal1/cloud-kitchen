// Express Router
const orderRouter = require('express').Router()

// Utility for handling validation results
const { validationResults } = require('../utils/utils')

// Order validation middlewares
const { orderValidation, confirmOrders } = require('../validators/order-validation')

// Order controller containing business logic
const orderController = require('../controller/order-controller')

// Middleware for JWT token verification
const { verifyToken } = require('../middleware/auth')

// Apply token verification to all routes in this router
orderRouter.use(verifyToken)

/**
 * Route: POST /orders/place-order
 * Description: Place a new order
 * Middlewares: 
 *   - orderValidation: validates request payload (product_name etc.)
 *   - validationResults: checks for validation errors
 * Controller: orderController.placeOrder handles order creation
 */
orderRouter.post(
    '/place-order',
    orderValidation,
    validationResults,
    orderController.placeOrder
)

/**
 * Route: GET /orders/processing-orders
 * Description: Get all orders that are currently processing
 * Middleware:
 *   - pendingOrders: fetches pending orders from DB and attaches to req.ordersList
 * Controller: orderController.processingOrders handles the response
 */
orderRouter.get(
    '/processing-orders',

    orderController.processingOrders
)

/**
 * Route: GET /orders/confirm-orders
 * Description: Get all orders that are confirmed/processed
 * Middleware:
 *   - confirmOrders: fetches processing orders from DB and attaches to req.ordersList
 * Controller: orderController.confirmOrders handles the response
 */
orderRouter.get(
    '/confirm-orders',
    confirmOrders,
    orderController.confirmOrders
)

// Export the router
module.exports = orderRouter
