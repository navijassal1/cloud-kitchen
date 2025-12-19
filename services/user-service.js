// Import user and user-device models
const { userModel, userDevicesModel } = require('../model/index-model')

// JWT token generators
const { generateAccessToken, generateRefreshToken } = require('../middleware/auth')

// UUID generator for device identification
const uuid = require('uuid').v4

module.exports = {

    /**
     * Service to register a new user
     * @param {Object} params
     * @param {Object} params.reqBody - Request body containing user details
     * @returns {Object} success response
     */
    signUpService: async ({ reqBody }) => {

        // Destructure required fields from request body
        const { first_name, last_name, username, email, password } = reqBody

        // Create new user record
        await userModel.create({
            first_name,
            last_name,
            slug: username,
            email,
            password, // ⚠️ Make sure password is hashed before saving
        })

        return { success: true }
    },

    /**
     * Service to log in a user and manage device tokens
     * @param {Object} params
     * @param {Object} params.reqUser - Authenticated user object
     * @param {Object} params.reqBody - Request body containing device info
     * @returns {Object} success response with tokens
     */
    loginService: async ({ reqUser, reqBody }) => {

        const { device_id, device_type } = reqBody

        // Generate JWT access and refresh tokens
        const accessToken = await generateAccessToken(reqUser)
        const refreshToken = await generateRefreshToken(reqUser)

        /**
         * Check if the user is already logged in on this device
         */
        const deviceAlreadyLogin = await userDevicesModel.findOne({
            where: {
                user_id: reqUser.id,
                device_id: device_id,
                device_type: device_type
            },
            raw: true
        })

        if (deviceAlreadyLogin) {
            // Update tokens for existing device login
            await userDevicesModel.update(
                {
                    access_token: accessToken,
                    refresh_token: refreshToken
                },
                {
                    where: {
                        user_id: reqUser.id,
                        device_id: device_id,
                        device_type: device_type
                    }
                }
            )
        } else {
            // Create a new device entry for first-time login
            await userDevicesModel.create({
                user_id: reqUser.id,
                access_token: accessToken,
                refresh_token: refreshToken,
                device_id: device_id || uuid(), // fallback if device_id not provided
                device_type: device_type
            })
        }

        // Remove password before returning user data
        const { password, ...userWithoutPassword } = reqUser

        return {
            success: true,
            data: {
                ...userWithoutPassword,
                access_token: accessToken,
                refresh_token: refreshToken
            }
        }
    }
}
