# KwachaGrow

**Track your money, understand your spending, and get smart ideas to save, invest, or start a small business.**

KwachaGrow is a personal finance, expense tracking, investment guidance, and small business planning assistant designed for users in Zambia.

## Features

### For Users
- Register and login with secure JWT authentication
- Dashboard with income, expenses, balance, charts, and smart recommendations
- Track income and expenses with categories
- Monthly budgets with progress warnings
- Savings goals with progress tracking
- Business idea recommender (15+ sample ideas)
- Investment option recommender
- Profit calculator with history
- Scam checker for suspicious offers
- Learning lessons for beginners
- Save favorite ideas and lessons
- Profile settings

### For Admins
- Admin dashboard with system statistics
- Manage users
- CRUD for business ideas, investment options, and learning content

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React, Vite, Tailwind CSS, Shadcn-style UI, Lucide React, Recharts, React Router, Axios |
| Backend | Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt |
| Database | MongoDB |

## Folder Structure

```
kwachagrow/
├── client/          # React frontend
│   └── src/
│       ├── components/
│       ├── context/
│       ├── lib/
│       └── pages/
├── server/          # Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas connection string

## Installation

### 1. Clone and install dependencies

```bash
cd futures
cd server && npm install
cd ../client && npm install
```

### 2. Environment variables

**Server** — copy `server/.env.example` to `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/kwachagrow
JWT_SECRET=your_super_secret_jwt_key_change_in_production
NODE_ENV=development
```

**Client** — copy `client/.env.example` to `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Seed the database

Make sure MongoDB is running, then:

```bash
cd server
npm run seed
```

This creates:
- Admin user
- 15 business ideas
- 7 investment options
- 12 learning lessons

## How to Run

### Backend (terminal 1)

```bash
cd server
npm run dev
```

API runs at `http://localhost:5000`

### Frontend (terminal 2)

```bash
cd client
npm run dev
```

App runs at `http://localhost:5173`

## Test Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@kwachagrow.com | Admin12345 |

Register a new user account from the Register page for regular user features.

## API Overview

- `POST /api/auth/register` — Register
- `POST /api/auth/login` — Login
- `GET /api/dashboard/summary` — Dashboard data (auth required)
- Full route list in server `routes/` folder

## Scam Checker Test

Paste this message in the Scam Checker:

> Invest K1,000 today and receive K5,000 in 3 days. Limited slots available. Join our WhatsApp group now.

Expected: **Likely Scam** with multiple red flags.

## License

MIT — built for educational and MVP use.
