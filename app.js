require("dotenv").config();

const express = require("express");
const path = require("path");
const morgan = require("morgan");

const app = express();

// Port
const PORT = process.env.PORT || 5000;

// Temporary Task Storage
let tasks = [];

// ================= Middleware =================
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

// ================= Routes =================

// Home Page
app.get("/", (req, res) => {
    res.render("index", {
        tasks
    });
});

// Add Task
app.post("/add-task", (req, res) => {

    const task = req.body.task;

    if (task && task.trim() !== "") {
        tasks.push(task.trim());
    }

    res.redirect("/");
});

// Delete Task
app.post("/delete-task/:id", (req, res) => {

    const id = parseInt(req.params.id);

    if (!isNaN(id)) {
        tasks.splice(id, 1);
    }

    res.redirect("/");
});

// Health Check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "UP",
        service: "DevTask",
        version: "1.0.0",
        timestamp: new Date().toISOString()
    });
});

// ================= Server =================

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
