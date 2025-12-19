// Order service layer
const orderServices = require('../services/order-service')

// Common response helper
const { response } = require('../helper/helper')

// HTTP response status codes
const { HTTPRESPONSE } = require('../enums/backend')

// Queue job to notify kitchen when orders are confirmed
const { orderConfirmationJob, sendEmailNotificationToKitchen } = require('../scheduler/send-order-notificaiton-queue')

module.exports = {

    /**
     * Controller to place a new order
     */
    placeOrder: async (req, res, next) => {
        try {
            // req.user -> authenticated user
            // req.productDetail -> product fetched during validation
            const result = await orderServices.orderPlaceMentService({
                reqUser: req.user,
                product: req.productDetail
            })

            if (!result.success) {
                return response(
                    res,
                    false,
                    HTTPRESPONSE.BADREQUEST,
                    "Unable to place the order at this time. Please try again later."
                )
            }

            return response(
                res,
                true,
                HTTPRESPONSE.SUCCESS,
                "Your order has been placed successfully and is now pending processing.",
                result.data
            )

        } catch (error) {
            next(error)
        }
    },

    /**
     * Controller to process pending orders
     */
    processingOrders: async (req, res, next) => {
        try {
            // req.ordersList is attached by pendingOrders middleware
            sendEmailNotificationToKitchen()

            return response(
                res,
                true,
                HTTPRESPONSE.SUCCESS,
                "Orders are now being processed and notifications have been sent to the kitchen.",
            )

        } catch (error) {
            next(error)
        }
    },

    /**
     * Controller to confirm processed orders
     */
    confirmOrders: async (req, res, next) => {
        try {
            /**
             * Trigger background job to notify kitchen
             * NOTE:
             * req.ordersList is attached by confirmOrders middleware
             */

            orderConfirmationJob(req.orderIdsList)

            return response(
                res,
                true,
                HTTPRESPONSE.SUCCESS,
                "All orders in processing have been successfully confirmed and the Users has been notified."
            )

        } catch (error) {
            next(error)
        }
    }
}
