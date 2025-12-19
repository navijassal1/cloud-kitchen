const { S3Client } = require('@aws-sdk/client-s3')
const { AWS_S3 } = require('../constants/backend')

const s3Client = new S3Client({
    credentials: {
        accessKeyId: AWS_S3.ACCESS_KEY,
        secretAccessKey: AWS_S3.SECRET_ACCESS_KEY
    },
    region: AWS_S3.BUCKET_REGION
})

module.exports = { s3Client }