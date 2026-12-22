const customerRoutes = require("./routes/customerRoutes");
const leadRoutes = require("./routes/leadRoutes");
const interactionRoutes = require("./routes/interactionRoutes");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/customers", customerRoutes);
app.use("/api/leads", leadRoutes);
app.use("/api/interactions", interactionRoutes);
// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to ConnectHub API",
        status: "Server is running"
    });
});

// Start server after connecting to MongoDB
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`ConnectHub server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();