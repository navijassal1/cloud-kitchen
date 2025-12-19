// Import necessary enums and models
const { ORDER_STATUS } = require("../../enums/backend"); // Enum for order statuses
const { orderModel } = require("../../model/index-model"); // ORM model for order operations
const fs = require('fs'); // File system module for logging

module.exports = {

    /**
     * Worker function to send "Order Received" email to the kitchen.
     * This function processes all pending orders, updates their status, 
     * logs actions, and handles errors gracefully.
     * 
     * @param {Object} job - BullMQ job object containing job-specific data (e.g., email recipient)
     * @returns {Array} - Array of successfully processed order IDs
     */
    sendEmailToKitchen: async (job) => {

        // Path for the log file to record order processing events
        const path = `${process.cwd()}/logs/order-logs.log`;

        // Array to store IDs of successfully processed orders
        let orderIds = [];


        // Ensure that the log directory exists; if not, create it recursively
        if (!fs.existsSync(path)) {
            fs.mkdirSync(path, { recursive: true });
        }

        /**
         * Fetch all orders that are currently in "PENDING" status
         * Exclude timestamps (createdAt, updatedAt, deletedAt) for cleaner log data
         * Use 'raw: true' to get plain objects instead of Sequelize instances
         */
        const pendingOrders = await orderModel.findAll({
            where: { status: ORDER_STATUS.PENDING },
            attributes: { exclude: ['createdAt', 'updatedAt', 'deletedAt'] },
            raw: true
        });

        // Log and exit if there are no pending orders
        if (pendingOrders.length === 0) {
            const logEntry = {
                timestamp: new Date().toISOString(), // Use UTC for consistency
                level: "INFO",
                status: ORDER_STATUS.PROCESSING,
                message: "There are no currently pending orders"
            };

            fs.appendFileSync(path, JSON.stringify(logEntry) + '\n', 'utf-8');
        }

        // Iterate over each pending order
        for (let i = 0; i < pendingOrders.length; i++) {
            let errorOccur = false
            const order = pendingOrders[i];
            let finalStatus = ORDER_STATUS.PROCESSING; // Default status before any errors

            
            try {

                // if (i == 1) { errorOccur = true }
            } catch (error) {
                // if (i == 1) { errorOccur = true }

                // Handle errors gracefully: update order status to "FAILED"

            }
            finally {

                if (!errorOccur) {

                    // Update the order status to "PROCESSING" before sending email
                    await orderModel.update(
                        { status: ORDER_STATUS.PROCESSING },
                        { where: { id: order.id } }
                    );
                }

                else {

                    finalStatus = ORDER_STATUS.FAILED;

                    await orderModel.update(
                        { status: ORDER_STATUS.FAILED },
                        { where: { id: order.id } }
                    );
                }
            }

            // Create a log entry for this order
            const logEntry = {
                timestamp: new Date().toISOString(),
                level: finalStatus === ORDER_STATUS.FAILED ? "ERROR" : "INFO",
                status: finalStatus,
                data: { order_id: order.id },
                INFO: `Mail sent to ${job.data.to}`
            };

            // Collect successfully processed order IDs
            if (finalStatus === ORDER_STATUS.PROCESSING) {
                orderIds.push(order.id);
            }

            // Append the log entry to the file
            fs.appendFileSync(path, JSON.stringify(logEntry) + '\n', 'utf-8');

            
            await new Promise(resolve => { setTimeout(resolve, 5000) }) // this code is used to wait 5sec like its doing such heavy task

            // Must to update progress to call worker.on('progress') listner
            const percent = Math.round(((i + 1) / pendingOrders.length) * 100);
            await job.updateProgress(percent);
        }


        // Return the array of processed order IDs
        return orderIds;
    }
};
