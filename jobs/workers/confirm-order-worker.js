// Import necessary enums and models
const { ORDER_STATUS } = require("../../enums/backend"); // Enum for order statuses
const { orderModel } = require("../../model/index-model"); // ORM model for order operations
const fs = require('fs'); // File system module for logging

module.exports = {

    /**
     * Worker function to confirm orders and send email notifications.
     * This function is intended to be executed as a BullMQ worker job.
     * 
     * @param {Object} job - BullMQ job object containing job data (e.g., order IDs)
     * @returns {Array} - Array of successfully confirmed order IDs
     */
    confirmOrderWorker: async (job) => {
        
        // Extract the order IDs passed in the job data
        const processingOrders = job.data.orderIds;

        // Path to the log file for order processing events
        const path = `${process.cwd()}/logs/order-logs.log`;

        // Array to store IDs of successfully confirmed orders
        let confirmOrderIds = [];

        // Ensure that the log directory exists; create recursively if it doesn't
        if (!fs.existsSync(path)) {
            fs.mkdirSync(path, { recursive: true });
        }

        // If there are no orders to process, log the information and exit
        if (processingOrders.length === 0) {
            const logEntry = {
                timestamp: new Date().toISOString(), // Use UTC for consistency
                level: "INFO",
                status: ORDER_STATUS.CONFIRMED,
                message: "There are no orders currently in processing"
            };

            fs.appendFileSync(path, JSON.stringify(logEntry) + '\n', 'utf-8');
        }

        // Iterate over each order ID to confirm the order
        for (let i = 0; i < processingOrders.length; i++) {
            let errorOccur = false
            const orderId = processingOrders[i];
            let finalStatus = ORDER_STATUS.CONFIRMED; // Default status

            try {

                // if (i == 3) { errorOccur = true }

            } catch (error) {
                // if (i == 3) { errorOccur = true }

            }
            finally {

                if (!errorOccur) {
                    // Update order status to "CONFIRMED" in the database
                    await orderModel.update(
                        { status: ORDER_STATUS.CONFIRMED },
                        { where: { id: orderId } }
                    );
                }
                else {
                    // If an error occurs, update order status to "FAILED"
                    finalStatus = ORDER_STATUS.FAILED;

                    await orderModel.update(
                        { status: ORDER_STATUS.FAILED },
                        { where: { id: orderId } }
                    );
                }
            }

            // Create a log entry for this order
            const logEntry = {
                timestamp: new Date().toISOString(),
                level: finalStatus === ORDER_STATUS.FAILED ? "ERROR" : "INFO",
                status: finalStatus,
                data: { order_id: orderId },
                INFO: 'Mail sent to Navdeep@gmail.com' // Log email notification (placeholder)
            };

            // Collect successfully confirmed order IDs
            if (finalStatus === ORDER_STATUS.CONFIRMED) {
                confirmOrderIds.push(orderId);
            }

            // Append the log entry to the log file
            fs.appendFileSync(path, JSON.stringify(logEntry) + '\n', 'utf-8');
        }
        // Return the list of confirmed orders
        return confirmOrderIds;
    }
};
