# User Authentication System (Node/Express + MongoDB + React)

End-to-end auth example with secure registration/login, JWT-based sessions, and protected routes.

## Project Structure
- `backend/` – Node.js + Express API with MongoDB, bcrypt, JWT, validation, and protected routes.
- `frontend/` – React app (Vite) with login/register forms, session persistence, and protected dashboard.

## Prerequisites
- Node.js 18+
- MongoDB running locally or accessible connection string

## Backend Setup
```bash
cd backend
npm install
cp .env.example .env  # set MONGO_URI, JWT_SECRET, JWT_EXPIRES_IN (e.g., 1h)
npm run dev           # server on http://localhost:5000
```

### API Highlights
- `POST /api/auth/register` – name, email, password (>=8 chars), returns JWT + user.
- `POST /api/auth/login` – email, password, returns JWT + user.
- `PATCH /api/auth/profile` – update name/email (requires token; email uniqueness enforced).
- `POST /api/auth/change-password` – requires currentPassword + newPassword (>=8 chars).

## Frontend Setup
```bash
cd frontend
npm install
npm run dev           # app on http://localhost:3000
# optional: set VITE_API_BASE in .env to point to API (defaults to http://localhost:5000/api)
```

### Frontend Features
- Home, Login, Register, Dashboard (protected) via React Router.
- Auth context persists JWT in `localStorage` and refreshes profile on load.
- Fetch wrappers automatically send `Authorization` header when token exists.

## Security Notes
- Passwords hashed with bcrypt (12 rounds).
- JWTs signed with `JWT_SECRET` and expiration (`JWT_EXPIRES_IN`).
- Input validation with `express-validator` and centralized error handling.
- CORS + JSON parsing enabled; errors avoid leaking stack traces to clients.

