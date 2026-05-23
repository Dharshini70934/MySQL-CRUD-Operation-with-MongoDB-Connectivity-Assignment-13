const express = require("express");
const mysql = require("mysql2");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();  // load .env variables first

const app = express();

// MySQL Connection
const mysqlConnection = mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE
});

mysqlConnection.connect((err) => {
    if(err){
        console.log(err);
    }
    else{
        console.log("MySQL Connected Successfully");
    }
});

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log("MongoDB Connection Error");
});

const mysqlcrud = require("./mysqlcrud");
app.use("/", mysqlcrud);

app.listen(process.env.PORT, () => {
    console.log(`Server Running on port ${process.env.PORT}`);
});