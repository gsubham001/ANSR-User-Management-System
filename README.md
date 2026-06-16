# User Management System with Authentication

A full-stack user management application with JWT authentication, built with React (Vite) on the frontend and Express + PostgreSQL (Neon) on the backend.

## Tech Stack

| Layer          | Technology                                                                                       |
| -------------- | ------------------------------------------------------------------------------------------------ |
| Frontend       | React (Vite), Tailwind CSS, react-hook-form, axios, react-router-dom                             |
| Backend        | Node.js, Express.js, pg (node-postgres), bcryptjs, jsonwebtoken, express-validator, dotenv, cors |
| Database       | PostgreSQL on Neon (via `DATABASE_URL`)                                                          |
| Authentication | JWT (stored in browser `localStorage`)                                                           |

## Prerequisites

- Node.js 18+
- npm 9+
- A Neon PostgreSQL project and connection string

## Project Structure

```text
userManagement/
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Signup.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Profile.jsx
│   │   ├── components/
│   │   │   ├── PrivateRoute.jsx
│   │   │   └── Navbar.jsx
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── App.jsx
│   │   └── main.jsx
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── userController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── userRoutes.js
│   ├── .env
│   └── index.js
└── README.md
```

## Setup

### 1. Clone and move to project root

```bash
cd userManagement
```

### 2. Install dependencies

Server:

```bash
cd server
npm install express pg bcryptjs jsonwebtoken express-validator dotenv cors
npm install -D nodemon
```

Client:

```bash
cd ../client
npm install axios react-hook-form react-router-dom
npm install -D tailwindcss postcss autoprefixer
```

Note: Dependencies are already installed in this workspace.

### 3. Configure environment variables

Create or update `server/.env` with:

```env
DATABASE_URL=<paste_neon_connection_string_here>
JWT_SECRET=mysupersecretjwtkey123
JWT_EXPIRES_IN=7d
PORT=5000
```

### 4. Run the backend

```bash
cd server
npm run dev
```

### 5. Run the frontend

```bash
cd client
npm run dev
```

Frontend runs at `http://localhost:5173` and backend runs at `http://localhost:5000`.

## How to Get Neon DATABASE_URL

1. Go to [Neon Console](https://console.neon.tech/).
2. Create a project (or open an existing one).
3. Go to your database dashboard and copy the connection string.
4. Paste it into `server/.env` as `DATABASE_URL`.
5. Ensure SSL is enabled (this project uses `ssl: { rejectUnauthorized: false }` in `db.js`).

## Environment Variables

| Variable         | Required | Description                               |
| ---------------- | -------- | ----------------------------------------- |
| `DATABASE_URL`   | Yes      | Neon PostgreSQL connection string         |
| `JWT_SECRET`     | Yes      | Secret used to sign and verify JWT tokens |
| `JWT_EXPIRES_IN` | No       | JWT expiry (default used: `7d`)           |
| `PORT`           | No       | Backend server port (default: `5000`)     |

## API Endpoints

| Method | Route               | Auth Required | Description                                           |
| ------ | ------------------- | ------------- | ----------------------------------------------------- |
| POST   | `/api/auth/signup`  | No            | Register a new user, hash password, return JWT + user |
| POST   | `/api/auth/login`   | No            | Authenticate user credentials and return JWT + user   |
| GET    | `/api/user/profile` | Yes           | Return authenticated user profile data                |

## Error Handling Notes

- Validation errors return `400`.
- Duplicate email (`PostgreSQL code 23505`) returns `409`.
- Missing or invalid JWT returns `401`.
- Unknown user on login/profile returns `404`.
- All error responses follow:

```json
{
  "success": false,
  "message": "..."
}
```

## Assumptions Made

- JWT token persistence is intentionally done in `localStorage` as requested.
- A single `users` table is sufficient for current authentication/profile requirements.
- CORS is open for local development (`cors()` default behavior).
- Password reset, email verification, and refresh tokens are out of scope.

## AI Usage Note

Parts of the initial project scaffolding and implementation were assisted by GitHub Copilot (GPT-5.3-Codex), with manual review and adjustment applied during development.
