const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err.message);
        return;
    }

    console.log("Connected to MySQL database!");
});

app.get("/", (req, res) => {
    res.send("Employee Management System API is running!");
});
app.get("/employees", (req, res) => {
    const sql = "SELECT * FROM employees";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("Error fetching employees:", err);
            return res.status(500).json({
                message: "Failed to fetch employees"
            });
        }

        res.json(results);
    });
});
app.post("/employees", (req, res) => {
    const {
        employee_id,
        name,
        email,
        department,
        designation,
        salary,
        joining_date
    } = req.body;

    const sql = `
        INSERT INTO employees
        (employee_id, name, email, department, designation, salary, joining_date)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        employee_id,
        name,
        email,
        department,
        designation,
        salary,
        joining_date
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error adding employee:", err);
            return res.status(500).json({
                message: "Failed to add employee"
            });
        }

        res.status(201).json({
            message: "Employee added successfully",
            employeeId: result.insertId
        });
    });
});
app.get("/employees/:id", (req, res) => {
    const { id } = req.params;

    const sql = "SELECT * FROM employees WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) {
            console.error("Error fetching employee:", err);
            return res.status(500).json({
                message: "Failed to fetch employee"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json(results[0]);
    });
});
app.put("/employees/:id", (req, res) => {
    const { id } = req.params;

    const {
        employee_id,
        name,
        email,
        department,
        designation,
        salary,
        joining_date
    } = req.body;

    const sql = `
        UPDATE employees
        SET employee_id = ?,
            name = ?,
            email = ?,
            department = ?,
            designation = ?,
            salary = ?,
            joining_date = ?
        WHERE id = ?
    `;

    const values = [
        employee_id,
        name,
        email,
        department,
        designation,
        salary,
        joining_date,
        id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("Error updating employee:", err);
            return res.status(500).json({
                message: "Failed to update employee"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee updated successfully"
        });
    });
});
app.delete("/employees/:id", (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM employees WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error("Error deleting employee:", err);
            return res.status(500).json({
                message: "Failed to delete employee"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.json({
            message: "Employee deleted successfully"
        });
    });
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});