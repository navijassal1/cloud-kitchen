// Redis Instance
const { REDIS } = require('../constants/backend')
const IORedis = require('ioredis')

// Create Redis Object For Connection
const redis = new IORedis({
  host: REDIS.HOST || "localhost", //localhost
  port: REDIS.PORT || 6379, //use customize redis port or default if not 
  maxRetriesPerRequest: null,
})
// console.log(4500, 'redis port in user')
redis.on('error', (err) => {
  console.error('Redis connection error', err);
});

process.on("SIGINT", () => { redis.disconnect(), process.exit(0) }) //on signal interupt
process.on("SIGTERM", () => { redis.disconnect(), process.exit(0) })// on signal terminate

module.exports = redis 