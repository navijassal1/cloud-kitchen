// Express Router
const productRouter = require('express').Router()

// Middlewares
const { productValidation ,productImageValidation} = require('../validators/product-validation') // Validate request payload
const { validationResults } = require('../utils/utils')                  // Handle validation errors
const { verifyToken } = require('../middleware/auth')                     // JWT authentication

// Controller
const productController = require('../controller/product-controller')

// Apply token verification to all routes in this router
productRouter.use(verifyToken)

/**
 * Route: POST /products/add-product
 * Description: Add a new product
 * Middlewares:
 *   - productValidation: checks product_name field
 *   - validationResults: sends validation errors if any
 * Controller: productController.addProduct handles product creation
 */
productRouter.post(
    '/add-product',
    productValidation,
    validationResults,
    productImageValidation,
    productController.addProduct
)

/**
 * Route: GET /products/list-products
 * Description: List all products
 * Controller: productController.listProducts handles fetching and sending product list
 */
productRouter.get(
    '/list-products',
    productController.listProducts
)

// Export the router
module.exports = productRouter
