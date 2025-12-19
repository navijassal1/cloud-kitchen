// JWT library for token generation and verification
const jwt = require('jsonwebtoken')

// Application constants (secrets, token expiry, etc.)
const constants = require('../constants/backend')

// Helper function for sending unauthorized response
const { unauthorized } = require('../helper/helper')

// Database models
const { userModel, userDevicesModel } = require('../model/index-model')

module.exports = {

    /**
     * Generate JWT Access Token
     * @param {Object} user - User object
     * @returns {String} JWT access token
     */
    generateAccessToken: async (user) => {
        // Token payload
        const payload = {
            id: user.id,
            email: user.email
        }

        // Sign and return access token
        const token = await jwt.sign(
            payload,
            constants.JWT_SECRET_KEY,
            { expiresIn: constants.ACCESS_TOKEN_LIFE }
        )

        return token
    },

    /**
     * Generate JWT Refresh Token
     * @param {Object} user - User object
     * @returns {String} JWT refresh token
     */
    generateRefreshToken: async (user) => {
        const payload = {
            id: user.id,
            email: user.email
        }

        // Sign and return refresh token
        const token = await jwt.sign(
            payload,
            constants.JWT_SECRET_KEY,
            { expiresIn: constants.REFRESH_TOKEN_LIFE }
        )

        return token
    },

    /**
     * Middleware to verify JWT access token
     * @param {Object} req
     * @param {Object} res
     * @param {Function} next
     */
    verifyToken: async (req, res, next) => {
        try {
            // Read Authorization header
            const authorization = req.headers.authorization

            // Validate Bearer token format
            if (!authorization || !authorization.startsWith("Bearer")) {
                return unauthorized(res)
            }

            // Extract token from "Bearer <token>"
            const userToken = authorization.split(' ')[1]

            // Verify token signature and expiry
            const payload = await jwt.verify(
                userToken,
                constants.JWT_SECRET_KEY
            )

            /**
             * Check if token exists in user devices table
             * This allows token revocation and multi-device handling
             */
            const user = await userDevicesModel.findOne({
                where: {
                    user_id: payload.id,
                    access_token: userToken
                },
                raw: true
            })

            if (!user) {
                return unauthorized(res)
            }

            // Fetch user data excluding sensitive fields
            const userData = await userModel.findOne({
                where: { id: payload.id },
                raw: true,
                attributes: {
                    exclude: [
                        "password",
                        "createdAt",
                        "updatedAt",
                        "deletedAt"
                    ]
                }
            })

            if (!userData) {
                return unauthorized(res)
            }

            // Attach user data to request object
            req.user = userData

            // Proceed to next middleware/controller
            next()

        } catch (error) {
            // Handle invalid or expired JWT
            if (error.name === 'JsonWebTokenError') {
                return unauthorized(res)
            }

            // Optional: handle token expiration separately
            if (error.name === 'TokenExpiredError') {
                return unauthorized(res)
            }
        }
    }
}
