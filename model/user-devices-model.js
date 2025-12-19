const db = require('../config/config')
const bcrypt = require("bcrypt")

const { Sequelize, sequelize, datatypes, model, op } = db

class userDevicesModel extends model { }

userDevicesModel.init({
    id: {
        type: datatypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    user_id: {
        type: datatypes.STRING
    },
    access_token: {
        type: datatypes.STRING
    },
    refresh_token: {
        type: datatypes.STRING
    },
    device_id: {
        type: datatypes.STRING
    },
    device_type: {
        type: datatypes.STRING
    }
}, {
   
    sequelize,
    tableName: 'user_devies',
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
    underscored: true
})

module.exports = userDevicesModel