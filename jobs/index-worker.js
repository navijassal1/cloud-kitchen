// Import Worker class from BullMQ to process background jobs
const { Worker } = require('bullmq')

// Redis connection used by BullMQ
const redis = require('../clients/redis')

// Worker functions for different job types
const { sendEmailToKitchen } = require('./workers/send-email-to-kitchen-worker')
const { confirmOrderWorker } = require('./workers/confirm-order-worker')

// Constants for job types and statuses
const { TYPES } = require('../constants/backend')
const { JOB_STATUS } = require('../enums/backend')

// Job model to store job execution details in database
const jobModel = require('../model/job-model')

/**
 * Mapping of job names (tags) to their respective worker functions
 */
const jobs = [
    { tags: TYPES.ORDER_RECEIVED, work: sendEmailToKitchen },
    { tags: TYPES.ORDER_CONFIRMED, work: confirmOrderWorker }
]

/**
 * Create a BullMQ worker that listens to
 * 'send-notification-to-kitchen-queue'
 */
const worker = new Worker(
    'send-notification-to-kitchen-queue',
    async (job) => {

        try {
            // Find the matching job handler based on job name
            const jobExists = jobs.find(j => j.tags === job.name)

            // Execute the worker function if found
            if (jobExists) {
                return await jobExists.work(job)
            }
        } catch (error) {
            // Log and rethrow error so BullMQ marks the job as failed
            console.log(error.message)
            throw error
        }
    },
    {
        // Redis connection for the worker
        connection: redis,
        concurrency:2
    }
)

/**
 * Event listener triggered when a job is Addes in worker
 * this helps us to see worker can run multiple job in parallel
 */
worker.on('active', async (job) => {
    // Save completed job details in databas

    console.log(`job ${job.id} added in Worker`)
})
/**
 * Event listener triggered when a job is in progress stage
 */
worker.on('progress', async (job) => {
    // Save completed job details in databas

    console.log(`job ${job.id}`,job.progress,'%','done')
})

/**
 * Event listener triggered when a job is completed successfully
 */
worker.on('completed', async (job,returnvalue) => {
    // Save completed job details in database
    await jobModel.create({
        job_id: job.id,
        job_name: job.name,
        queue_id: job.queue.id,
        queue_name: job.queue.name,
        order_list:returnvalue,
        status: JOB_STATUS.COMPLETED
    })

    console.log(`job ${job.id} Completed`)
})

/**
 * Event listener triggered when a job fails
 */
worker.on('failed', async (job) => {

    console.log('Job failed event triggered')

    // Save failed job details in database
    await jobModel.create({
        job_id: job.id,
        job_name: job.name,
        queue_id: job.queue.id,
        queue_name: job.queue.name,
        order_list:job.data.orderlist,
        status: JOB_STATUS.Failed
    })

    console.log(`job ${job.id} Failed. Reason =>`, job.failedReason)
})

// Log message to indicate worker is active and listening for jobs
console.log('worker Listening jobs....')
