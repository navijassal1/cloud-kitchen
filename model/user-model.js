const db = require('../config/config')
const bcrypt = require("bcrypt")

const { Sequelize, sequelize, datatypes, model, op } = db

class userModel extends model { }

userModel.init({
    id: {
        type: datatypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    first_name: {
        type: datatypes.STRING
    },
    last_name: {
        type: datatypes.STRING
    },
    slug: {
        type: datatypes.STRING
    },
    email: {
        type: datatypes.STRING
    },
    password: {
        type: datatypes.STRING
    },
}, {
    hooks: {
        beforeCreate: async (userModel, options) => {
            userModel.password = await bcrypt.hash(userModel.password,10)
        }
    },
    sequelize,
    tableName: 'users',
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
    underscored: true
})

module.exports=userModel