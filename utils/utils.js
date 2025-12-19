// Express-validator result function to gather validation errors
const { validationResult } = require('express-validator')

// HTTP response codes enum
const { HTTPRESPONSE } = require('../enums/backend')

module.exports = {
    /**
     * Middleware to handle validation errors from express-validator
     * @param {Object} req - Express request object
     * @param {Object} res - Express response object
     * @param {Function} next - Next middleware function
     */
    validationResults: (req, res, next) => {
        // Gather validation errors from the request
        const err = validationResult(req)

        // If validation errors exist
        if (!err.isEmpty()) {

            // Take the first error for determining HTTP status
            let firstError = err.array()[0]
            let status = HTTPRESPONSE.BADREQUEST
            const defaultMessage = 'Invalid entries'

            // Check if error message is an object with a code
            if (typeof firstError.msg === 'object' && firstError.msg !== null) {
                const errorCode = firstError.msg.code

                // Map custom error codes to HTTP status
                switch (errorCode) {
                    case "BADREQUEST":
                    case "INVALID":
                        status = HTTPRESPONSE.BADREQUEST // 400
                        break;
                    case "NOT_FOUND":
                        status = HTTPRESPONSE.NOTFOUND // 404
                        break;
                    case "UNPROCESSIBLE":
                        status = HTTPRESPONSE.UNPROCCESSIBLE // 422
                        break;
                    default:
                        status = HTTPRESPONSE.BADREQUEST // fallback 400
                        break;
                }
            }

            // Prepare detailed error messages for each field
            let errors = {}
            err.array().forEach((error) => {
                if (typeof error.msg === 'object' && error.msg !== null) {
                    errors[error.path] = error.msg.message
                } else {
                    errors[error.path] = error.msg
                }
            });

            // Return formatted error response
            return res.status(status).json({
                success: false,
                message: defaultMessage,
                errors: errors
            })
        }

        // No validation errors, proceed to next middleware
        next()
    }
}
