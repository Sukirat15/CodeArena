const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "CodeArena",
    password: "Kirat2002@1234",
    port: 5432
});

module.exports = pool;