// External module: express-validator for validating incoming HTTP requests
const { body } = require("express-validator");

// Internal modules: database models, enums, and helper functions
const { productModel, orderModel } = require('../model/index-model'); // ORM models
const { Op } = require("sequelize");
const { response } = require("../helper/helper");
const { HTTPRESPONSE, ORDER_STATUS } = require("../enums/backend");

module.exports = {

    /**
     * Middleware array for validating order requests.
     * Ensures required fields are provided and that the product exists in the database.
     */
    orderValidation: [

        /**
         * Validate the "product_name" field
         */
        body("product_name")
            .notEmpty() // Field must not be empty
            .withMessage("Product ID is required") // Error message if empty
            .bail() // Stop further validations for this field if empty

            /**
             * Custom validator to check whether the product exists in the database.
             * Attaches the product details to req.productDetail if found.
             */
            .custom(async (value, { req }) => {
                // Fetch product by slug
                const productExist = await productModel.findOne({
                    where: { slug: value },
                    attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] }, // Exclude unnecessary fields
                    raw: true // Return plain object instead of Sequelize instance
                });

                // Throw a structured error if the product does not exist
                if (!productExist) {
                    throw { code: 'UNPROCESSIBLE', message: 'Product does not exist' };
                }

                // Attach product details to request object for later use in controllers
                req.productDetail = productExist;

                return true; // Validation passed
            })
    ],

    confirmOrders: async (req, res, next) => {
        try {
            const { order_ids } = req.body

            const orderIdsList = await orderModel.findAll({
                where: {
                    id: {
                        [Op.in]: order_ids
                    },
                    status: ORDER_STATUS.PROCESSING
                },
                attributes: {
                    exclude: ['createdAt', 'updatedAt', 'deletedAt']
                },
                raw: true,
            })

            // if(orderIdsList.length===0){return response(res,false,HTTPRESPONSE.UNPROCCESSIBLE,'There is no order in processing')}

            if (orderIdsList.length !== order_ids.length) { return response(res, false, HTTPRESPONSE.UNPROCCESSIBLE, 'The order could not be processed or may not exist') }

            const orderIds = orderIdsList.map(order => order.id)

            req.orderIdsList = orderIds

            next()
        } catch (error) {
            next(error)
        }
    }
};
