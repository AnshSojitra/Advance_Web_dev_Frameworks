const express = require("express");
const router = express.Router();

const validateTaskId = require("../middleware/validateTaskId");

// In-memory task storage
let tasks = [
    {
        id: 1,
        title: "Learn Express.js",
        completed: false
    },
    {
        id: 2,
        title: "Build REST API",
        completed: false
    }
];


// =====================================================
// GET /tasks
// Get all tasks
// =====================================================

router.get("/", (req, res) => {

    res.status(200).json({
        message: "Tasks retrieved successfully",
        tasks: tasks
    });

});


// =====================================================
// POST /tasks
// Create a new task
// =====================================================

router.post("/", (req, res, next) => {

    try {

        const { title, completed } = req.body;

        if (!title) {
            return res.status(400).json({
                error: "Title is required"
            });
        }

        const newTask = {
            id: tasks.length > 0
                ? tasks[tasks.length - 1].id + 1
                : 1,

            title: title,

            completed: completed || false
        };

        tasks.push(newTask);

        res.status(201).json({
            message: "Task created successfully",
            task: newTask
        });

    } catch (error) {

        next(error);

    }

});


// =====================================================
// PUT /tasks/:id
// Update an existing task
// =====================================================

router.put("/:id", validateTaskId, (req, res, next) => {

    try {

        const id = parseInt(req.params.id);

        const task = tasks.find(task => task.id === id);

        if (!task) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        const { title, completed } = req.body;

        if (title !== undefined) {
            task.title = title;
        }

        if (completed !== undefined) {
            task.completed = completed;
        }

        res.status(200).json({
            message: "Task updated successfully",
            task: task
        });

    } catch (error) {

        next(error);

    }

});


// =====================================================
// DELETE /tasks/:id
// Delete a task
// =====================================================

router.delete("/:id", validateTaskId, (req, res, next) => {

    try {

        const id = parseInt(req.params.id);

        const taskIndex = tasks.findIndex(task => task.id === id);

        if (taskIndex === -1) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        const deletedTask = tasks.splice(taskIndex, 1)[0];

        res.status(200).json({
            message: "Task deleted successfully",
            task: deletedTask
        });

    } catch (error) {

        next(error);

    }

});


module.exports = router;