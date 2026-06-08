const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Namma create panna User Schema

const router = express.Router();

// 1. REGISTER API (POST http://localhost:5000/api/auth/register)
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // User already irukaangala nu check panrom
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "Email already registered pa!" });

        // Password hash panrom (Security)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Save new user
        user = new User({ name, email, password: hashedPassword });
        await user.save();

        res.status(201).json({ message: "User registered successfully! 🎉" });
    } catch (error) {
        res.status(500).json({ message: "Server error!", error: error.message });
    }
});

// 2. LOGIN API (POST http://localhost:5000/api/auth/login)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // User check
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid email or password!" });

        // Password check
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid email or password!" });

        // Generate JWT Token
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({ message: "Login successful! 🚀", token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (error) {
        res.status(500).json({ message: "Server error!", error: error.message });
    }
});

module.exports = router;