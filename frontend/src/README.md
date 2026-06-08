# AVquints Core - Advanced Task Management Platform 🚀

A premium production-grade Task Management Web Application built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js) with hyper-fast **Tailwind CSS v4** interface architecture. Designed for streamlined workspace operation tracking with secure encrypted user environments.

---

## 🛠️ Technological Architecture

- **Frontend Core:** React 19 (Vite), Functional Components, Hooks (`useState`, `useEffect`), Axios, Tailwind CSS v4 Engine.
- **Backend Architecture:** Node.js, Express.js, RESTful API Routes, JWT Bearer Token Guard Middleware.
- **Data Stratum:** MongoDB, Mongoose Object Modeling Schemas.

---

## ✨ Features Implemented

### 🔓 Secure Authentication System
- Explicit user registration and authorization endpoints.
- Password hashing protections mapped seamlessly into the cluster.
- Stateful user storage via browser LocalStorage context parameters.

### 📋 Full Operational Task CRUD Engine
- **Create:** Dynamic task construction targeting unique user references (`userId`).
- **Read:** Contextual database queries rendering individual dashboards.
- **Update:** Real-time state transition mechanics toggling `In Progress` and `Completed` statuses instantly.
- **Delete:** Total cascading item purges from MongoDB instances via clean cryptographic validation.

---

## ⚙️ Local Development Environment Setup

### Prerequisites
- Node.js installed locally.
- A running MongoDB Atlas Instance or local server configuration.

### 📡 1. Backend Server Initialization
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create a .env file and configure your environmental variables:
# PORT=5000
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_signature_key

# Fire up the development engine
npm run dev