// Express Router
const userRouter = require('express').Router()

// Middlewares
const { validationResults } = require('../utils/utils')             // Handles validation errors
const { signUpValidation, loginValidation } = require('../validators/user-validatioins') // User input validation
const { verifyToken } = require('../middleware/auth')               // JWT authentication

// Controller
const userController = require('../controller/user-controller')

/**
 * Route: POST /users/signup
 * Description: User registration
 * Middlewares:
 *   - signUpValidation: validates user input (name, email, password, etc.)
 *   - validationResults: formats and sends validation errors
 * Controller: userController.signUp handles creating a new user
 */
userRouter.post(
    '/signup',
    signUpValidation,
    validationResults,
    userController.signUp
)

/**
 * Route: POST /users/login
 * Description: User login
 * Middlewares:
 *   - loginValidation: validates email, password, and device info
 *   - validationResults: sends validation errors if any
 * Controller: userController.login handles login and returns JWT tokens
 */
userRouter.post(
    '/login',
    loginValidation,
    validationResults,
    userController.login
)

// Apply token verification to all routes below
userRouter.use(verifyToken)

/**
 * Route: GET /users/user-details
 * Description: Get details of the logged-in user
 * Middleware: verifyToken ensures request is authenticated
 * Controller: userController.userDetails returns user info excluding sensitive fields
 */
userRouter.get(
    '/user-details',
    userController.userDetails
)

// Export the router
module.exports = userRouter
