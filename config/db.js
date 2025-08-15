const mysql = require("mysql2")

const pool = mysql.createPool({
    host: "localhost",
    user:  "root",
    password: "L123456",
    database: "user"
})

module.exports = pool.promise();