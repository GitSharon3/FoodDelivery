import mongoose from "mongoose";

// User schema defines the shape of a user document in MongoDB.
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["customer", "restaurant", "admin"],
    default: "customer"
  }
});

// Export the User model for use in controllers and services.
export default mongoose.model("User", userSchema);