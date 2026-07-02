const express = require("express");
const path = require("path");

const app = express();
const PORT = 5000;

// Temporary Task Storage
let tasks = [];

// Middleware
app.use(express.urlencoded({ extended: true }));

// View Engine
app.set("view engine", "ejs");

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// Home Route
app.get("/", (req, res) => {
    res.render("index", {
        tasks: tasks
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

// Health Check
app.get("/health", (req, res) => {
    res.json({
        status: "OK",
        message: "DevTask Server is Healthy 🚀"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
