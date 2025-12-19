module.exports = {

    /**
     * HTTP response status codes
     */
    HTTPRESPONSE: {
        SUCCESS: 200,
        CREATED: 201,
        CONFLICT: 409,
        BADREQUEST: 400,
        UNAUTHORIZED: 401,
        NOTFOUND: 404,
        UNPROCCESSIBLE: 422,
        INTERNALERROR: 500,
    },

    /**
     * Order status values
     */
    ORDER_STATUS: {
        PENDING: 'Pending',
        PROCESSING: 'Processing',
        CONFIRMED: 'Confirmed',
        OUT_FOR_DELIVERY: 'Out for Delivery',
        DELIVERED: 'Delivered',
        FAILED: 'Failed'
    },

    /**
     * Background job status values
     */
    JOB_STATUS: {
        COMPLETED: 'Completed',
        PROCESSING: 'Processing',
        Failed: 'Failed',
    }
}
