import express from "express";
import { register, login } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

// Register a new user account.
router.post("/register", register);

// Authenticate a user and return a JWT token.
router.post("/login", login);

// Protected endpoint that returns the currently authenticated user.
router.get("/me", authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

export default router;