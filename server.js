const express = require("express");

const app = express();

const studentRoutes = require("./routes/studentRoutes");

// Middleware
app.use(express.json());

// Student API routes
app.use("/api/students", studentRoutes);

// Home API
app.get("/", (req, res) => {
    res.send("Welcome to Student Management API");
});

// Start server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});