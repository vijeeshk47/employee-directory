
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Sample employee data
const employees = [
    {
        id: 1,
        name: "Rahul Sharma",
        department: "IT",
        designation: "System Administrator"
    },
    {
        id: 2,
        name: "Priya Nair",
        department: "HR",
        designation: "HR Executive"
    },
    {
        id: 3,
        name: "Arun Kumar",
        department: "Finance",
        designation: "Accountant"
    }
];

// Home page API
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// GET API - List all employees
app.get("/employees", (req, res) => {
    res.status(200).json(employees);
});

// POST API - Add a new employee
app.post("/employees", (req, res) => {
    const { name, department, designation } = req.body;

    // Validate employee details
    if (
        typeof name !== "string" || !name.trim() ||
        typeof department !== "string" || !department.trim() ||
        typeof designation !== "string" || !designation.trim()
    ) {
        return res.status(400).json({
            message: "Name, department and designation are required"
        });
    }

    // Create new employee
    const newEmployee = {
        id: employees.length
            ? Math.max(...employees.map(employee => employee.id)) + 1
            : 1,
        name: name.trim(),
        department: department.trim(),
        designation: designation.trim()
    };

    // Add employee to array
    employees.push(newEmployee);

    // Send success response
    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// GET API - Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Employee Directory application is healthy",
        timestamp: new Date().toISOString()
    });
});
// Start the server
app.listen(PORT, HOST, () => {
    console.log(`Employee Directory running at http://${HOST}:${PORT}`);
});
