const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let tasks = [];

// Serve frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// API: get tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// API: add task
app.post("/tasks", (req, res) => {
    const task = {
        id: Date.now(),
        text: req.body.text
    };

    tasks.push(task);
    res.json(task);
});

// API: delete task
app.post("/delete/:id", (req, res) => {
    tasks = tasks.filter(t => t.id != req.params.id);
    res.send("Deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});