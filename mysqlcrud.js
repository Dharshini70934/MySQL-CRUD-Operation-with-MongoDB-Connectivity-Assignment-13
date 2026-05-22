const express = require("express");
const router = express.Router();

const mysql = require("mysql2");
const dotenv = require("dotenv");
dotenv.config();

// MySQL Connection here so this file is independent
const mysqlConnection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

// CREATE
router.get('/add', (req, res) => {
    let sql = `
    INSERT INTO students(name, age, course)
    VALUES ('vikash', 21, 'BTech'), ('kiran', 22, 'BE'), ('Anoj', 23, 'MSC')
    `;
    mysqlConnection.query(sql, (err, result) => {
        if (err) {
            res.send(err);
        } else {
            res.send('Student Added Successfully');
        }
    });
});

// READ
router.get("/read", (req, res) => {
    let sql = "SELECT * FROM students";
    mysqlConnection.query(sql, (err, result) => {
        if(err){
            res.send("Read Error");
        }
        else{
            res.send(result);
        }
    });
});

// UPDATE
router.get("/update", (req, res) => {
    let sql = "UPDATE students SET course='M.Tech' WHERE id=1";
    mysqlConnection.query(sql, (err, result) => {
        if(err){
            res.send("Update Error");
        }
        else{
            res.send("Data Updated");
        }
    });
});

// DELETE
router.get("/delete", (req, res) => {
    let sql = "DELETE FROM students WHERE id=1";
    mysqlConnection.query(sql, (err, result) => {
        if(err){
            res.send("Delete Error");
        }
        else{
            res.send("Data Deleted");
        }
    });
});

module.exports = router;