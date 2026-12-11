const Task = require("../models/Task");

// 1. Create a new task
const createTask = async (req, res) => {
    try {
        const { title, description, completed } = req.body;

        const task = await Task.create({
            title,
            description,
            completed
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 2. Get all tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });

        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 3. Get a single task
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: error.message
        });
    }
};

// 4. Update a task
const updateTask = async (req, res) => {
    try {
        const updates = {};

        for (const field of ["title", "description", "completed"]) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json(task);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// 5. Delete a task
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });
    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: error.message
        });
    }
};

// Export all controllers
module.exports = {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
};