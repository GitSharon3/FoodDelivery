import mongoose from "mongoose";

// Connect to MongoDB using the provided URI.
export const connectDatabase = async (mongoUri) => {
  return mongoose.connect(mongoUri);
};
