const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Task API routes
app.use("/api/tasks", taskRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("To-Do List API is running successfully");
});

const PORT = process.env.PORT || 5000;

// Connect database and start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});