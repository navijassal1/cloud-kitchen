// Redis connection instance used by BullMQ for queue management
const redis = require('../clients/redis');

// BullMQ Queue class
const { Queue } = require('bullmq');

// Constants for job types
const { TYPES } = require('../constants/backend');

/**
 * Queue responsible for sending notifications to the kitchen.
 * Uses Redis as the backend for job persistence.
 */
const sendNotificationToKitchenQueue = new Queue(
    'send-notification-to-kitchen-queue', // Queue name
    {
        connection: redis, // Redis connection instance
        defaultJobOptions: {
            removeOnComplete: true, // Automatically remove jobs after successful completion
            removeOnFail: true,     // Automatically remove jobs after failure
        }
    }
);

/**
 * Add an "order received" notification job to the queue.
 * This will be processed by the worker responsible for sending emails to the kitchen.
 * 
 * @param {Object} user - User placing the order (currently not used)
 * @param {Array} orderList - List of orders to notify (currently not used)
 */
const sendEmailNotificationToKitchen = async () => {
    // Add job to queue with job type 'ORDER_RECEIVED' and job data
    const job = await sendNotificationToKitchenQueue.add(
        TYPES.ORDER_RECEIVED,
        {
            to: "kitchen@gmail.com", // Recipient for the notification
        }
    );

    console.log('Job added to queue. Job ID:', job.id); // Log job addition
};

/**
 * Add an "order confirmed" notification job to the queue.
 * This can be used when an order is confirmed and the kitchen or other systems need notification.
 */
const orderConfirmationJob = async (orderIdsList) => {
    // Add job to queue with job type 'ORDER_CONFIRMED'
    const job = await sendNotificationToKitchenQueue.add(TYPES.ORDER_CONFIRMED,{
        orderIds:orderIdsList
    });

    console.log('Job added to queue. Job ID:', job.id); // Log job addition
};

// Export functions to add jobs to the queue
module.exports = {
    sendEmailNotificationToKitchen,
    orderConfirmationJob
};
