import "dotenv/config";
import app from "./app.js";
import { connectDatabase } from "./src/config/db.js";

// Use the configured port or fallback to 8000.
const PORT = process.env.PORT || 8000;
const MONGO_URI = process.env.MONGO_URI;

// Ensure the database connection string is available.
if (!MONGO_URI) {
  console.error("Missing MONGO_URI in environment variables");
  process.exit(1);
}

// Connect to MongoDB before starting the server.
connectDatabase(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });