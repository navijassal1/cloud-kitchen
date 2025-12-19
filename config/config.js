// Import Sequelize core components
const { Sequelize, Model, DataTypes, Op } = require("sequelize")

// Import database configuration constants
const { DB } = require('../constants/backend')

/**
 * Initialize Sequelize with database configuration
 */
const sequelize = new Sequelize(
    DB.DB_NAME,   // Database name
    DB.USER,      // Database username
    DB.PASSWORD,  // Database password
    {
        host: DB.HOST,
        port: DB.PORT,
        dialect: 'mysql',
        logging: false, // Disable SQL query logging
    }
)

/**
 * Centralized connection object
 * Exported to be reused across all models
 */
const connection = {}

connection.Sequelize = Sequelize
connection.sequelize = sequelize
connection.datatypes = DataTypes
connection.model = Model
connection.op = Op

module.exports = connection
