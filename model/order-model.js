const db = require('../config/config')

const { Sequelize, sequelize, datatypes, model, op } = db

class orderModel extends model { }

orderModel.init({
    id: {
        type: datatypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: datatypes.INTEGER
    },
    product_id: {
        type: datatypes.INTEGER
    }, 
    status: {
        type: datatypes.STRING
    }, 

}, {

    sequelize,
    tableName: 'orders',
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
    underscored: true
}
)

module.exports = orderModel