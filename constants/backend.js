// Load environment variables from .env file
require('dotenv').config()

module.exports = {

    /**
     * Server configuration
     */
    SERVER_PORT: process.env.PORT,

    /**
     * Redis configuration
     */
    REDIS: {
        HOST: process.env.REDISHOST,
        PORT: process.env.REDISPORT,
    },

    /**
     * JWT configuration
     */
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    ACCESS_TOKEN_LIFE: process.env.ACCESS_TOKEN_LIFE,
    REFRESH_TOKEN_LIFE: process.env.REFRESH_TOKEN_LIFE,

    /**
     * Background job / queue types
     */
    TYPES: {
        ORDER_RECEIVED: 'order-received',
        ORDER_CONFIRMED: 'order-confirmed'
    },
    /**
    * DB configuration
    */

    DB: {
        DB_NAME: process.env.DB_NAME,
        USER: process.env.DB_USER,
        PASSWORD: process.env.DB_PASSWORD,
        PORT: process.env.DB_PORT,
        HOST: process.env.DB_HOST,

    },
    /**
    * DB configuration
    */

    // AWS_S3: {
    //     BUCKET_NAME: process.env.BUCKET_NAME,
    //     BUCKET_REGION: process.env.BUCKET_REGION,
    //     ACCESS_KEY: process.env.ACCESS_KEY,
    //     SECRET_ACCESS_KEY: process.env.SECRET_ACCESS_KEY,

    // }
}
