// Product service layer
const productServices = require('../services/product-service')

// Common response helper
const { response } = require('../helper/helper')

// HTTP response status codes
const { HTTPRESPONSE } = require('../enums/backend')

module.exports = {

    /**
     * Controller to add a new product
     */
    addProduct: async (req, res, next) => {
        try {
            // Call service to add product
            const result = await productServices.addProductService({
                reqUser: req.user,
                reqBody: req.body,
                reqImageDetails:req.imageDetails
            })

            // Handle failure case
            if (!result.success) {
                return response(
                    res,
                    false,
                    HTTPRESPONSE.BADREQUEST,
                    "Unable to add the product. Please try again later."
                )
            }

            // Success response
            return response(
                res,
                true,
                HTTPRESPONSE.CREATED,
                "The product has been added successfully."
            )

        } catch (error) {
            // Pass error to global error handler
            next(error)
        }
    },

    /**
     * Controller to list all products
     */
    listProducts: async (req, res, next) => {
        try {
            // Call service to fetch product list
            const result = await productServices.listProductsService()

            // Handle failure case
            if (!result.success) {
                return response(
                    res,
                    false,
                    HTTPRESPONSE.BADREQUEST,
                    "Unable to retrieve the product list. Please try again later."
                )
            }

            // Success response with data
            return response(
                res,
                true,
                HTTPRESPONSE.SUCCESS,
                result.message,
                result.data
            )

        } catch (error) {
            // Pass error to global error handler
            next(error)
        }
    }
}
