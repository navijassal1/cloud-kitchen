const db = require('../config/config')

const { Sequelize, sequelize, datatypes, model, op } = db

class jobModel extends model { }

jobModel.init({
    id: {
        type: datatypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    job_id:{
        type:datatypes.INTEGER
    },
    job_name:{
        type:datatypes.STRING
    },
    queue_id: {
        type: datatypes.STRING
    },
    queue_name:{
        type:datatypes.STRING
    },
    order_list:{
        type:datatypes.JSON
    },
    status: {
        type: datatypes.STRING
    }, 

}, {

    sequelize,
    tableName: 'jobs',
    freezeTableName: true,
    timestamps: true,
    paranoid: true,
    underscored: true
}
)

module.exports = jobModel