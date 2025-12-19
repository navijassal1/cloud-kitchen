// Internal modules
const { userModel } = require('../model/index-model')
const { body } = require('express-validator')
const bcrypt = require('bcrypt')

// Reserved usernames that cannot be used
const RESERVED = [
    "admin", "root", "system", "support", "contact",
    "help", "security", "api", "null", "owner",
    "test", "me",
]

module.exports = {

    /**
     * Sign Up Validation
     */
    signUpValidation: [

        // First Name
        body("first_name")
            .notEmpty().withMessage("First name is required.").bail()
            .isLength({ min: 3, max: 25 }).withMessage("First name must be between 3 and 25 characters long.").bail()
            .matches(/^[a-zA-Z][a-zA-Z\s.'-]*$/)
            .withMessage("First name must start with a letter and contain only letters, spaces, hyphens, or apostrophes.").bail(),

        // Last Name
        body("last_name")
            .notEmpty().withMessage("Last name is required.").bail()
            .isLength({ min: 3, max: 25 }).withMessage("Last name must be between 3 and 25 characters long.").bail()
            .matches(/^[a-zA-Z][a-zA-Z\s.'-]*$/)
            .withMessage("Last name must start with a letter and contain only letters, spaces, hyphens, or apostrophes.").bail(),

        // Username
        body("username")
            .notEmpty().withMessage("Username is required.").bail()
            .isLength({ min: 3, max: 20 }).withMessage("Username must be 3–20 characters long.").bail()
            .matches(/^[a-z0-9]+([._-]?[a-z0-9]+)*$/)
            .withMessage("Username can contain only letters, numbers, and (._-) without consecutive or trailing special characters.").bail()
            .custom(value => {
                if (RESERVED.includes(value)) {
                    throw { code: "BADREQUEST", message: "This username is reserved and cannot be used." }
                }
                return true
            }).bail()
            .custom(async value => {
                const usernameExists = await userModel.findOne({ where: { slug: value }, raw: true })
                if (usernameExists) {
                    throw { code: "BADREQUEST", message: "This username is already taken." }
                }
                return true
            }).bail(),

        // Email
        body("email")
            .trim().notEmpty().withMessage("Email address is required.").bail()
            .isLength({ min: 6, max: 320 }).withMessage("Email address must be between 6 and 320 characters.").bail()
            .isEmail().withMessage("Please enter a valid email address.").bail()
            .custom(async value => {
                const emailExists = await userModel.findOne({ where: { email: value }, raw: true })
                if (emailExists) {
                    throw { code: 'UNPROCESSIBLE', message: 'This email address is already registered.' }
                }
                return true
            }).bail(),

        // Password
        body("password")
            .trim().notEmpty().withMessage("Password is required.").bail()
            .isLength({ min: 8, max: 32 }).withMessage("Password must be between 8 and 32 characters.").bail()
            .isStrongPassword({ minLength: 8, minUppercase: 1, minLowercase: 1, minNumbers: 1, minSymbols: 1 })
            .withMessage("Password must include at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.").bail(),

        // Confirm Password
        body("confirm_password")
            .trim().notEmpty().withMessage("Confirm password is required.").bail()
            .custom((value, { req }) => {
                if (value !== req.body.password) {
                    throw { code: "INVALID", message: "Confirm password does not match the password." }
                }
                return true
            }).bail(),
    ],

    /**
     * Login Validation
     */
    loginValidation: [

        // Email
        body("email")
            .notEmpty().withMessage("Email address is required.").bail()
            .isLength({ min: 6, max: 320 }).withMessage("Email address must be between 6 and 320 characters.").bail()
            .isEmail().withMessage("Please enter a valid email address.").bail(),

        // Password
        body("password")
            .trim().notEmpty().withMessage("Password is required.").bail()
            .custom(async (value, { req }) => {
                const { email } = req.body
                const user = await userModel.findOne({
                    where: { email },
                    attributes: { exclude: ["createdAt", "updatedAt", "deletedAt"] },
                    raw: true,
                })
                if (!user) {
                    throw { code: "UNPROCESSIBLE", message: "Login failed: Please check your username and password and try again." }
                }
                const correctPassword = await bcrypt.compare(value, user.password)
                if (!correctPassword) {
                    throw { code: "UNPROCESSIBLE", message: "Login failed: Please check your username and password and try again." }
                }
                req.loginUser = user
                return true
            }).bail(),

        // Device ID
        body("device_id")
            .notEmpty().withMessage("Device ID is required.").bail()
            .isString().withMessage("Device ID must be a string.").bail()
            .trim(),

        // Device Type
        body("device_type")
            .notEmpty().withMessage("Device type is required.").bail()
            .isString().withMessage("Device type must be a string.").bail()
            .trim(),
    ],
}
