const express = require('express');
const Task = require('../models/Task');
const { protect } = require('../middleware/authMiddleware'); // Guard-ah import panrom

const router = express.Router();

// 1. CREATE TASK API (POST http://localhost:5000/api/tasks)
router.post('/', protect, async (req, res) => {
    try {
        const { title, description } = req.body;
        
        const newTask = new Task({
            title,
            description,
            userId: req.userId // Logged-in user id middleware-la irunthu varuthu
        });

        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(500).json({ message: "Task create panna mudila!", error: error.message });
    }
});

// 2. GET ALL TASKS FOR THE LOGGED-IN USER (GET http://localhost:5000/api/tasks)
router.get('/', protect, async (req, res) => {
    try {
        // Logged-in user-oda tasks-ah mattum database-la irunthu edukrom
        const tasks = await Task.find({ userId: req.userId });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: "Server error, tasks fetch panna mudiyla pa!", error: error.message });
    }
});

// 3. UPDATE TASK API (PUT http://localhost:5000/api/tasks/:id)
router.put('/:id', protect, async (req, res) => {
    try {
        const { title, description, status } = req.body;

        // Step 1: Find the specific task using URL parameter ID
        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Taskae illa pa! Not found." });
        }

        // Step 2: Security check - Only the owner can update their own task
        if (task.userId.toString() !== req.userId) {
            return res.status(401).json({ message: "Not authorized to update this task pa!" });
        }

        // Step 3: Check dynamic updates from req.body
        if (title) task.title = title;
        if (description) task.description = description;
        if (status) task.status = status;

        // Step 4: Save updated document to MongoDB
        const updatedTask = await task.save();
        res.status(200).json(updatedTask);

    } catch (error) {
        res.status(500).json({ message: "Server error, update panna mudiyala pa!", error: error.message });
    }
});
// 4. DELETE TASK API (DELETE http://localhost:5000/api/tasks/:id)
router.delete('/:id', protect, async (req, res) => {
    try {
        // Step 1: Find the specific task using URL parameter ID
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: "Taskae illa pa! Not found." });
        }

        // Step 2: Security check - Only the owner can delete this task
        if (task.userId.toString() !== req.userId) {
            return res.status(401).json({ message: "Not authorized to delete this task pa!" });
        }

        // Step 3: Remove the task from MongoDB
        await task.deleteOne();
        
        res.status(200).json({ message: "Task deleted successfully from database! 🗑️🔥" });

    } catch (error) {
        res.status(500).json({ message: "Server error, delete panna mudiyala pa!", error: error.message });
    }
});

module.exports = router;