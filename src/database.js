const { Sequelize } = require("sequelize")
require('dotenv').config()

class Database {
    constructor() {
        this.init()
    }

    init() {
        this.db = new Sequelize({
            database: process.env.DB_DATABASE ?? 'exemplo',
            host: process.env.DB_HOST ?? 'localhost',
            username: process.env.DB_USER ?? 'root',
            dialect: 'postgres',
            password: process.env.DB_PASSWORD ?? '',
            dialectOptions: {
                ssl: {
                    require: true,
                    rejectUnauthorization: false
                }
            }
        })
    }
}

module.exports = new Database()