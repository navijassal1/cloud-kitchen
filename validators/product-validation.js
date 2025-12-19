// External module: express-validator for request validation
const { asyncSend } = require("bullmq")
const { body } = require("express-validator")

module.exports = {

    /**
     * Validation middleware for adding or updating a product
     */
    productValidation: [
        body("product_name")
            .notEmpty() // Ensure the field is provided
            .withMessage("Product name is required and cannot be empty.")
            .bail() // Stop further validation if empty
            .matches(/^[A-Za-z\s]+$/) // Only letters and spaces allowed
            .withMessage("Product name must contain only letters and spaces.")
    ],

    productImageValidation: async (req, res, next) => {

        const image = req.files.image || null

        const allowedTypes = [
            'image/jpeg',   // .jpg, .jpeg (most common for photos)
            'image/png',    // .png (supports transparency)
            'image/webp'    // .webp (modern, smaller size, high quality)
        ];
        if (!allowedTypes.includes(image.mimetype)) {
            return res.status(400).json({
                message: 'Invalid file type. Please upload an image in JPG, PNG, or WEBP format.'
            });
        }
        const fileName=image.name
        const buffer=image.data
        const mimetype=image.mimetype

        req.imageDetails={fileName,buffer,mimetype}

        next()

    }

}
