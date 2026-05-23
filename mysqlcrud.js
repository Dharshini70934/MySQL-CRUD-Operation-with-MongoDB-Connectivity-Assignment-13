const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const router = express.Router();
const mysql = require("mysql2");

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
    VALUES ('Dharshini', 21, 'BTech'), ('Priya', 22, 'BE'), ('Sneha', 23, 'MSC'), ('Ramya', 20, 'BSC')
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
    let sql = "UPDATE students SET course='MCA' WHERE id=2";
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
    let sql = "DELETE FROM students WHERE id=3";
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