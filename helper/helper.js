// Sequelize operator for advanced queries
const { Op } = require("sequelize")

// HTTP response status codes enum
const { HTTPRESPONSE } = require("../enums/backend")

// Product model (used for slug uniqueness check)
const productModel = require("../model/product-model")

module.exports = {

    /**
     * Standard success/error response formatter
     * @param {Object} res - Express response object
     * @param {Boolean} success - Success flag
     * @param {Number} status - HTTP status code
     * @param {String} message - Response message
     * @param {Object} data - Optional response data
     */
    response: (res, success, status, message, data = {}) => {
        return res.status(status).json({
            success: success,
            message: message,
            data: data
        })
    },

    /**
     * Unauthorized response helper
     * @param {Object} res - Express response object
     */
    unauthorized: (res) => {
        return res.status(HTTPRESPONSE.UNAUTHORIZED).json({
            success: false,
            message: 'Unauthorized'
        })
    },

    /**
     * Convert string or array of strings into a base slug
     * Example:
     *  "Chicken Burger" -> "chicken-burger"
     *  ["Chicken", "Burger"] -> "chicken-burger"
     * @param {String|Array} nameParts
     * @returns {String} base slug
     */
    toBaseSlug: (nameParts) => {

        // Clean a string: lowercase, remove special chars, replace spaces with "-"
        const clean = (str) =>
            str
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "")

        // Ensure input is always treated as an array
        const parts = Array.isArray(nameParts) ? nameParts : [nameParts]

        /**
         * Create a unique list of slug parts
         * - Flatten array
         * - Remove duplicates
         */
        const base = [
            ...new Set(
                parts.flatMap((item) => {
                    return clean(item).split("-")
                })
            ),
        ]

        // Convert array to slug string
        return base.join("-")
    },

    /**
     * Generate a unique slug for a given model and name
     * Automatically appends numbers if slug already exists
     * Example:
     *  product -> product
     *  product -> product-1
     *  product -> product-2
     *
     * @param {Object} model - Sequelize model (currently unused)
     * @param {String|Array} nameParts - Name used for slug generation
     * @returns {String} unique slug
     */
    generateUniqueSlug: async (model, nameParts) => {

        // Generate base slug
        const baseSlug = module.exports.toBaseSlug(nameParts)

        // Find all slugs starting with baseSlug (including soft-deleted ones)
        const slugExists = await productModel.findAll({
            where: {
                slug: { [Op.like]: `${baseSlug}%` }
            },
            paranoid: false, // include soft-deleted records
            attributes: ['id', 'slug'],
            raw: true
        })

        // If no slug exists, return base slug
        if (slugExists.length === 0) {
            return baseSlug
        }

        /**
         * Collect used numeric suffixes
         * Example:
         *  product      -> 0
         *  product-1    -> 1
         *  product-2    -> 2
         */
        const usedNumber = new Set()

        slugExists.forEach((row) => {
            if (baseSlug === row.slug) {
                usedNumber.add(0)
            } else {
                const parts = row.slug.split("-")
                const last = Number(parts[parts.length - 1])
                usedNumber.add(last)
            }
        })

        // Find the smallest unused number
        let n = 0
        while (usedNumber.has(n)) {
            n++
        }

        // Return final unique slug
        return n === 0 ? baseSlug : `${baseSlug}-${n}`
    }
}
