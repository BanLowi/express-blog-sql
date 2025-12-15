const mysql = require("mysql2");

/* load env file */
const { loadEnvFile } = require('node:process');
loadEnvFile();
/*
logs env file data
console.log(process.env.USER);
*/

const connection = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DATABASE
});

connection.connect((err) => {

    if (err) return res.status(500).json({ error: true, message: "couldn't connect!" })
    console.log("connected!");

})

module.exports = connection