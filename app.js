
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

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

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

// Employee List API
app.get("/employees", (req, res) => {
    res.json(employees);
});

app.listen(PORT, HOST, () => {
    console.log(`Employee Directory running at http://${HOST}:${PORT}`);
});
