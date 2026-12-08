# FreelanceFlow – Freelancer Work Manager

A beginner-friendly MERN application for managing clients, projects, invoices and payments.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas
- npm

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Create `backend/.env` using `.env.example`, then set your MongoDB connection string and JWT secret.
```bash
npm run dev
```
Backend runs at http://localhost:5000

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Included modules
- Register/login with JWT stored in an HttpOnly cookie
- Dashboard summary
- Client CRUD
- Project CRUD and status tracking
- Invoice creation and payment status tracking
- Responsive starter UI

## Notes
This is a working starter application. Configure MongoDB before running it. For production, add HTTPS, stricter cookie settings, email verification, automated tests, and deployment-specific CORS settings.
