
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Read server port
const PORT = process.env.PORT || 5000;

// Security headers
app.use(helmet());

// Allow our local website to communicate with the API
const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500"
];

app.use(cors({
    origin: allowedOrigins
}));

// Allow JSON data
app.use(express.json({ limit: "20kb" }));

// Homepage route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to WICKED FITS Backend!",
        status: "Running"
    });
});

// API health-check route
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "WICKED FITS API is working!",
        database: "Not connected yet"
    });
});

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log(" WICKED FITS BACKEND");
    console.log("--------------------------------");
    console.log(`Server running: http://localhost:${PORT}`);
    console.log("API status: Ready");
});
