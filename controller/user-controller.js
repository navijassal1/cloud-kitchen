// User service layer
const userServices = require('../services/user-service')

// Common response helper
const { response } = require('../helper/helper')

// HTTP response status codes
const { HTTPRESPONSE } = require('../enums/backend')

module.exports = {

    /**
     * Controller to handle user signup
     */
    signUp: async (req, res, next) => {
        try {
            // Call service to create user
            const result = await userServices.signUpService({
                reqBody: req.body
            })

            // Handle failure case
            if (!result.success) {
                return response(
                    res,
                    false,
                    HTTPRESPONSE.BADREQUEST,
                    "Unable to create account. Please try again."
                )
            }

            // Success response
            return response(
                res,
                true,
                HTTPRESPONSE.CREATED,
                "Account created successfully."
            )

        } catch (error) {
            // Pass error to global error handler
            next(error)
        }
    },

    /**
     * Controller to handle user login
     */
    login: async (req, res, next) => {
        try {
            // req.loginUser is attached during login validation
            const result = await userServices.loginService({
                reqUser: req.loginUser,
                reqBody: req.body
            })

            // Handle failure case
            if (!result.success) {
                return response(
                    res,
                    false,
                    HTTPRESPONSE.BADREQUEST,
                    "Invalid credentials. Please check your email and password."
                )
            }

            // Success response with tokens
            return response(
                res,
                true,
                HTTPRESPONSE.CREATED,
                "Login successful.",
                result.data
            )

        } catch (error) {
            // Pass error to global error handler
            next(error)
        }
    },

    /**
     * Controller to fetch logged-in user details
     */
    userDetails: async (req, res, next) => {
        try {
            // req.user is attached by verifyToken middleware
            const userDetails = req.user

            return response(
                res,
                true,
                HTTPRESPONSE.SUCCESS,
                "User details retrieved successfully.",
                userDetails
            )

        } catch (error) {
            // Pass error to global error handler
            next(error)
        }
    }
}
