# FinSecure: Credit Risk Assessment and Fraud Detection System

A full-stack fintech web application built with **React.js**, **Node.js/Express**, and **MongoDB**.

---

## 🚀 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React.js + Bootstrap 5 + Bootstrap Icons |
| Backend   | Node.js + Express.js             |
| Database  | MongoDB + Mongoose               |
| Auth      | JWT + bcryptjs                   |
| HTTP      | Axios                            |

---

## 📁 Project Structure

```
FinSecure/
├── backend/
│   ├── config/        → db.js (MongoDB connection)
│   ├── controllers/   → authController.js, transactionController.js, fraudEngine.js
│   ├── middleware/    → authMiddleware.js (JWT protect)
│   ├── models/        → User.js, Transaction.js
│   ├── routes/        → authRoutes.js, transactionRoutes.js
│   ├── .env           → Environment variables
│   └── server.js      → Express entry point
│
└── frontend/
    ├── public/        → index.html
    └── src/
        ├── components/ → Navbar, Sidebar, FraudAlert, StatusBadge, PrivateRoute
        ├── context/    → AuthContext.js
        ├── pages/      → Login, Register, Dashboard, AddTransaction, Transactions, CreditScore
        ├── services/   → api.js (Axios calls)
        ├── App.js      → Routes
        └── index.css   → Global styles
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally on port 27017)
- npm

---

### 1. Start MongoDB
Make sure MongoDB is running:
```bash
mongod
```
Or use MongoDB Compass / Atlas.

---

### 2. Backend Setup
```bash
cd backend
npm install
npm run dev
```
> Backend runs on: **http://localhost:5000**

**Environment Variables** (`backend/.env`):
```
MONGO_URI=mongodb://localhost:27017/finsecure
JWT_SECRET=finsecure_jwt_secret_key_2024_very_secure
PORT=5000
```

---

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```
> Frontend runs on: **http://localhost:3000**

---

## 🔗 API Endpoints

### Auth routes (`/api/auth`)
| Method | Endpoint           | Description        | Auth |
|--------|--------------------|--------------------|------|
| POST   | /register          | Register new user  | No   |
| POST   | /login             | Login user         | No   |
| GET    | /profile           | Get user profile   | Yes  |

### Transaction routes (`/api/transactions`)
| Method | Endpoint           | Description              | Auth |
|--------|--------------------|--------------------------|------|
| POST   | /                  | Add new transaction      | Yes  |
| GET    | /                  | Get all transactions     | Yes  |
| GET    | /stats             | Get transaction stats    | Yes  |

---

## 🛡️ Fraud Detection Rules

| Rule                              | Score Added |
|-----------------------------------|-------------|
| Amount > ₹50,000                  | +40         |
| Location ≠ Home city             | +20         |
| Time between 12AM–5AM            | +20         |
| ≥ 3 transactions in 1 minute     | +30         |
| Device mismatch                   | +20         |

**Decision:**
- Score ≥ 70 → 🔴 **Fraud**
- Score 40–69 → 🟡 **Suspicious**
- Score < 40  → 🟢 **Safe**

---

## 📊 Credit Score System

- **Initial Score:** 750
- **Safe transaction:** +5 points
- **Suspicious transaction:** -10 points
- **Fraud transaction:** -30 points
- **Range:** 300 (Poor) → 900 (Excellent)

---

## ✅ Features Checklist

- [x] User Registration & Login with JWT
- [x] Password hashing with bcryptjs
- [x] Protected routes (frontend + backend)
- [x] Add transactions with full validation
- [x] Multi-factor fraud detection engine
- [x] Real-time fraud alerts (Bootstrap alerts)
- [x] Credit score calculation & display
- [x] Transaction history with search & filter
- [x] Responsive UI (Bootstrap grid)
- [x] Navbar + Sidebar layout
- [x] Bootstrap Icons throughout
- [x] Frontend + Backend input validation

---

## 👨‍💻 Developed For

**4th Semester IT Project — FinSecure**  
Full-stack application demonstrating real-world fintech concepts.
