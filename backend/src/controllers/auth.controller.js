import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// JWT secret must be provided in environment variables for token signing.
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET in environment variables");
}

// Controller to handle new user registration.
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate required fields from the request body.
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required" });
    }

    // Prevent duplicate accounts using the same email.
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // Hash the password before saving it to the database.
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });

    // Remove password from response to keep it secure.
    const responseUser = user.toObject();
    delete responseUser.password;

    return res.status(201).json(responseUser);
  } catch (error) {
    console.error("Register error", error);
    return res.status(500).json({ message: "Registration failed" });
  }
};

// Controller to handle user login and JWT issuance.
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate required login fields.
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Compare provided password with stored hashed password.
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // Create a signed JWT token for authenticated sessions.
    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    const responseUser = user.toObject();
    delete responseUser.password;

    return res.json({ token, user: responseUser });
  } catch (error) {
    console.error("Login error", error);
    return res.status(500).json({ message: "Login failed" });
  }
};