// // Import AWS S3 commands from AWS SDK v3
// const { GetObjectCommand, PutObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3')
// const { getSignedUrl } = require('@aws-sdk/s3-request-presigner')
// // Import constants and S3 client configuration
// const { AWS_S3 } = require('../constants/backend')
// const { s3Client } = require('../config/s3-config')

// // S3 bucket name from constants
// const bucketName = AWS_S3.BUCKET_NAME

// module.exports = {

//     /**
//      * Upload a file to S3
//      * @param {Object} params
//      * @param {string} params.fileName - Name of the file to store in S3
//      * @param {Buffer} params.buffer - File data as a Buffer
//      * @param {string} params.mimetype - MIME type of the file (e.g., 'image/png')
//      */
//     uploadFile: async ({ fileName, buffer, mimetype }) => {
//         try {
//             console.log(buffer, mimetype, 'in s3 service')

//             // Define parameters for S3 upload
//             const params = {
//                 Bucket: bucketName,  // S3 bucket name
//                 Key: fileName,       // File name in S3
//                 Body: buffer,        // File content
//                 ContentType: mimetype // MIME type
//             }

//             // Create a command to upload the object
//             const command = new PutObjectCommand(params)

//             // Send the upload command to S3
//             await s3Client.send(command)
//         } catch (error) {
//             console.error('Error uploading file to S3:', error)
//             throw error  // Rethrow error for upstream handling
//         }
//     },

//     /**
//      * Retrieve a file from S3
//      * @param {string} key - S3 object key (file name)
//      * @returns {Promise} - S3 object data
//      */
//     getFile: async (key) => {
//         try {
//             // Create a command to get the object from S3
//             const command = new GetObjectCommand({
//                 Bucket: bucketName,
//                 Key: key
//             })

//             const imageUrl = await getSignedUrl(s3Client, command, { expiresIn: 60 * 5 })
//             // Send the get command to S3 and return the result
//             return imageUrl
//             // return await s3Client.send(command)
//         } catch (error) {
//             console.error('Error fetching file from S3:', error)
//             throw error
//         }
//     },

//     /**
//      * Delete a file from S3
//      * @param {string} key - S3 object key (file name)
//      * @returns {Promise<boolean>} - Returns true if deletion is successful
//      */
//     deleteFile: async (key) => {
//         try {
//             // Create a command to delete the object from S3
//             const command = new DeleteObjectCommand({
//                 Bucket: bucketName,
//                 Key: key
//             })

//             // Send the delete command to S3
//             await s3Client.send(command)
//             return truex
//         } catch (error) {
//             console.error('Error deleting file from S3:', error)
//             throw error
//         }
//     }
// }
