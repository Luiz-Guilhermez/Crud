import mysql from "mysql2";

export const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "4j+62g5V",
    database: "crud"
})