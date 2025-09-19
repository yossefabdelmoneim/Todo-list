const { Pool } = require("pg");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({path: path.resolve(__dirname, "../.env")});

const pool = new Pool({
    user: process.env.DATABASE_USERNAME,
    host: process.env.DATABASE_HOST,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    port: process.env.DATABASE_PORT,
});

module.exports = pool;
