# FoodDelivery Backend

## Overview
This backend is a Node.js Express API for authentication and user management. It uses MongoDB for persistence and JSON Web Tokens (JWT) for authentication.

## Folder structure
- `app.js` - Express app setup and route registration
- `server.js` - Application startup and database connection
- `src/config/db.js` - MongoDB connection helper
- `src/controllers/auth.controller.js` - Authentication controller logic
- `src/middleware/auth.js` - JWT authentication middleware
- `src/models/user.js` - Mongoose user schema
- `src/routes/auth.routes.js` - Auth route definitions

## Environment variables
Create a `.env` file from `.env.example`.

Required variables:
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret for signing JWT tokens
- `PORT` - Optional server port, defaults to `5000`

> Do not commit `.env` to version control. The `.gitignore` file already ignores it.

## Run locally
Install dependencies and start the server:

```bash
cd backend
npm install
npm run dev
```

For production:

```bash
npm start
```

## API Endpoints
### POST /api/auth/register
Register a new user.

Request body:
- `name` (string)
- `email` (string)
- `password` (string)

Response:
- `201` on success with user object (password excluded)
- `400` when missing fields
- `409` when email already exists

### POST /api/auth/login
Login with email and password.

Request body:
- `email` (string)
- `password` (string)

Response:
- `200` on success with `token` and user object (password excluded)
- `400` when credentials are missing or invalid
- `404` when user not found

## Maintenance notes
- Keep sensitive settings in `.env`
- Use a strong `JWT_SECRET` and rotate it if needed
- Add request validation for production use (for example, `express-validator`)
- Protect additional routes by applying `authMiddleware`
- Add centralized error handling middleware if more routes are introduced

## Next improvements
- Add role-based authorization for restaurant/admin features
- Add route tests using Jest or another test runner
- Add password reset and email verification flows
- Add logging middleware for request and error tracking
