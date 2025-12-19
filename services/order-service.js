// Import Order model
const { orderModel } = require('../model/index-model')

// Import order status enum
const { ORDER_STATUS } = require('../enums/backend')

module.exports = {

    /**
     * Service to place a new order
     * @param {Object} params
     * @param {Object} params.reqUser - Logged-in user details
     * @param {Object} params.product - Product details
     * @returns {Object} success response
     */
    orderPlaceMentService: async ({ reqUser, product }) => {

        // Create new order with PENDING status
       const order= await orderModel.create({
            user_id: reqUser.id,
            product_id: product.id,
            status: ORDER_STATUS.PENDING
        })

        return { success: true ,data:{order_id:order.id}}
    },
}
