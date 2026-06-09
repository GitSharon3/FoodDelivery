import jwt from "jsonwebtoken";

// JWT secret must be defined for token verification.
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("Missing JWT_SECRET in environment variables");
}

// Middleware to protect routes and verify JWT tokens.
export const authMiddleware = (req, res, next) => {
  try {
    // Read the Authorization header from the request.
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    // Extract the token from the header.
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    // Attach decoded token data to the request for downstream handlers.
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ message: "Unauthorized" });
  }
};