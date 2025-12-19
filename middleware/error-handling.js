module.exports = {

    /**
     * Global error-handling middleware
     * This middleware catches errors passed via `next(err)`
     * and sends a standardized JSON response.
     *
     * @param {Object} err  - Error object
     * @param {Object} req  - Express request object
     * @param {Object} res  - Express response object
     * @param {Function} next - Express next middleware
     */
    errorHandler: (err, req, res, next) => {

        // Send JSON response with error status and message
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
