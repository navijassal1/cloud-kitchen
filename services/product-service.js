// Helper function to generate a unique slug for products
const { generateUniqueSlug } = require('../helper/helper')

// Product database model
const { productModel } = require('../model/index-model')
// const s3Service = require('../services/aws-s3-serivce')

module.exports = {

    /**
     * Service to add a new product
     * @param {Object} params
     * @param {Object} params.reqUser - Logged-in user details
     * @param {Object} params.reqBody - Request body containing product data
     * @returns {Object} success response
     */
    addProductService: async ({ reqUser, reqBody,reqImageDetails }) => {

        // Extract product name from request body
        const { product_name } = reqBody
        const {fileName,buffer,mimetype}=reqImageDetails
        
        console.log(fileName)

        // Generate a unique slug for the product
        const uniqueSlug = await generateUniqueSlug(productModel, product_name)

        // s3Service.uploadFile({fileName,buffer,mimetype})

        // Create new product record in database
        await productModel.create({
            user_id: reqUser.id,
            product_name: product_name,
            slug: uniqueSlug,
            image_name:fileName
        })

        return { success: true }
    },

    /**
     * Service to list all products
     * @returns {Object} success response with product list
     */
    listProductsService: async () => {

        // Fetch all products excluding timestamp fields
        const productList = await productModel.findAll({
            attributes: {
                exclude: ['createdAt', 'updatedAt', 'deletedAt']
            }
        })

        /**
         * If no products are found, return an empty list
         * NOTE:
         * The condition `!productList.length > 0` works,
         * but `productList.length === 0` is clearer.
         */
        if (productList.length === 0) {
            return {
                success: true,
                message: 'There are no currently available products',
                data: productList
            }
        }

        // Return product list
        return {
            success: true,
            message: 'Products list fetched successfully',
            data: productList
        }
    }
}
