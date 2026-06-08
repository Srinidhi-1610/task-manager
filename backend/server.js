const express = require('express');
const cors = require('cors');

// 1. First-ae dotenv-ah load panna porom
require('dotenv').config();

// 2. Database config-ah import panna porom
const connectDB = require('./config/db.js'); 

const app = express();

// 3. Database-ah connect panna function call
connectDB(); 

// Middlewares
app.use(cors());
app.use(express.json()); // Postman-la irunthu JSON data-ah read panna ithu rumba mukkiyam

// 4. AUTHENTICATION ROUTES LINK (Register & Login)
// Ippo unga register API link: http://localhost:5000/api/auth/register
// Unga login API link: http://localhost:5000/api/auth/login
app.use('/api/auth', require('./routes/authRoutes.js'));
app.use('/api/tasks', require('./routes/taskRoutes.js'));
// Sample Route
app.get('/', (req, res) => {
    res.send("AVquints Project Backend Running Successfully!");
});

// Port Setup
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});