const express = require("express");

const logger = require("./middleware/logger");
const validateContentType = require("./middleware/validateContentType");
const errorHandler = require("./middleware/errorHandler");

const taskRoutes = require("./routes/tasks");

const app = express();
const PORT = 5000;

// Parse JSON request body
app.use(express.json());

// Global logging middleware
app.use(logger);

// Content-Type validation for POST and PUT
app.use(validateContentType);

// Task routes
app.use("/tasks", taskRoutes);

// Custom 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found",
        message: `Cannot ${req.method} ${req.originalUrl}`
    });
});

// Global error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});