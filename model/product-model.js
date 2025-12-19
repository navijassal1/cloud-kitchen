const db = require('../config/config')

const { Sequelize, sequelize, datatypes, model, op } = db

class productModel extends model { }

productModel.init({
    id: {
        type: datatypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    user_id: {
        type: datatypes.INTEGER
    },
    product_name: {
        type: datatypes.STRING
    },
    slug: {
        type: datatypes.STRING
    },
    image_name:{
        type:datatypes.STRING
    }


}, {

    sequelize,
    tableName: 'products',
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
    underscored: true
}
)

module.exports = productModel