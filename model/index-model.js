const userModel = require("./user-model")
const userDevicesModel = require("./user-devices-model")
const productModel = require("./product-model")
const orderModel = require("./order-model")
const jobModel = require("./job-model")

const syncModels = async () => {

    await userModel.sync({ force: true })
    await userDevicesModel.sync({ force: true })
    await productModel.sync({ force: true })
    await orderModel.sync({ force: true })
    await jobModel.sync({ force: true })

    console.log('All models Sync Successfully')
}

// syncModels() 

// // product Assiciations with orders
// productModel.hasMany(orderModel, {
//     foreignKey: 'product_id',
//     as: 'orders'
// })
// orderModel.belongsTo(productModel, {
//     foreignKey: 'product_id',
//     as: 'products'
// })

// // users Assiciations with orders
// userModel.hasMany(orderModel, {
//     foreignKey: 'user_id',
//     as: 'orders'
// })
// orderModel.belongsTo(userModel, {
//     foreignKey: 'user_id',
//     as: 'users'
// })

// // users Assiciations with producs
// userModel.hasMany(productModel, {
//     foreignKey: 'user_id',
//     as: 'products'
// })

// productModel.belongsTo(userModel, {
//     foreignKey: 'user_id',
//     as: 'users'
// })



module.exports = { userModel, userDevicesModel, productModel ,orderModel,jobModel}