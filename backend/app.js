import express from "express";
import cors from "cors";
import authRoutes from "./src/routes/auth.routes.js";

// Create the Express application instance.
const app = express();

// Enable CORS for cross-origin requests and parse JSON bodies.
app.use(cors());
app.use(express.json());

// Mount authentication-related routes under /api/auth.
app.use("/api/auth", authRoutes);

// Health check endpoint for uptime and service monitoring.
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Catch-all handler for any undefined routes.
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

export default app;