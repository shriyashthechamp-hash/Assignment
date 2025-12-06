# Store Rating Application - Full-Stack Web Application

A complete full-stack web application for rating stores with role-based access control, built with Express.js, TypeScript, PostgreSQL, TypeORM, and React.js.

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [System Architecture](#system-architecture)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Default Credentials](#default-credentials)

## 🎯 Overview

This application provides a comprehensive store rating system with three distinct user roles:
- **System Administrator**: Manages users and stores
- **Store Owner**: Views ratings for their store
- **Normal User**: Browses stores and submits ratings

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.x
- **Language**: TypeScript 5.x
- **Database**: PostgreSQL 14+
- **ORM**: TypeORM 0.3.x
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Validation**: Zod
- **Testing**: Jest, Supertest

### Frontend
- **Framework**: React 18.x
- **Build Tool**: Vite 5.x
- **Language**: TypeScript 5.x
- **Routing**: React Router DOM 6.x
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS 3.x
- **State Management**: React Context API

## ✨ Features

### Global Features
- JWT-based authentication with refresh tokens
- Role-based access control (RBAC)
- Password hashing with bcrypt
- Input validation (frontend + backend)
- Sorting and filtering on all tables
- Responsive design
- Error handling and loading states

### Admin Features
- Dashboard with statistics (total users, stores, ratings)
- User management (create, list, view details, filter, sort)
- Store management (create, list, filter, sort)
- View user details including store rating for owners

### Normal User Features
- Signup and login
- Browse all stores
- Search stores by name or address
- View store ratings (average + personal)
- Submit ratings (1-5 stars)
- Modify existing ratings
- Update password

### Store Owner Features
- View store dashboard
- See average rating
- View list of users who rated the store
- Update password

## 🏗 System Architecture

```
┌─────────────────┐
│  React Frontend │
│   (Port 5173)   │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────┐
│ Express Backend │
│   (Port 5000)   │
└────────┬────────┘
         │ TypeORM
         ▼
┌─────────────────┐
│   PostgreSQL    │
│   (Port 5432)   │
└─────────────────┘
```

## 📁 Project Structure

```
store-rating-app/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts          # TypeORM configuration
│   │   ├── entities/
│   │   │   ├── User.ts               # User entity with roles
│   │   │   ├── Store.ts              # Store entity
│   │   │   ├── Rating.ts             # Rating entity
│   │   │   └── RefreshToken.ts       # Refresh token entity
│   │   ├── controllers/
│   │   │   ├── authController.ts     # Authentication endpoints
│   │   │   ├── adminController.ts    # Admin endpoints
│   │   │   ├── userController.ts     # User endpoints
│   │   │   └── ownerController.ts    # Owner endpoints
│   │   ├── services/
│   │   │   ├── authService.ts        # Auth business logic
│   │   │   ├── adminService.ts       # Admin business logic
│   │   │   ├── userService.ts        # User business logic
│   │   │   └── ownerService.ts       # Owner business logic
│   │   ├── middlewares/
│   │   │   ├── authMiddleware.ts     # JWT verification
│   │   │   ├── roleMiddleware.ts     # Role-based access
│   │   │   ├── validateRequest.ts    # Input validation
│   │   │   └── errorHandler.ts       # Global error handling
│   │   ├── routes/
│   │   │   ├── authRoutes.ts         # /api/auth routes
│   │   │   ├── adminRoutes.ts        # /api/admin routes
│   │   │   ├── userRoutes.ts         # /api/user routes
│   │   │   └── ownerRoutes.ts        # /api/owner routes
│   │   ├── utils/
│   │   │   ├── jwtUtils.ts           # JWT helpers
│   │   │   ├── passwordUtils.ts      # Password hashing
│   │   │   └── validators.ts         # Zod schemas
│   │   ├── app.ts                    # Express app setup
│   │   └── server.ts                 # Server entry point
│   ├── scripts/
│   │   └── seed.ts                   # Database seeding
│   ├── tests/
│   │   ├── unit/                     # Unit tests
│   │   └── integration/              # Integration tests
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.tsx             # Login page
│   │   │   ├── Signup.tsx            # Signup page
│   │   │   ├── AdminDashboard.tsx    # Admin dashboard
│   │   │   ├── UserStoreList.tsx     # User store browsing
│   │   │   ├── OwnerDashboard.tsx    # Owner dashboard
│   │   │   └── UpdatePassword.tsx    # Password update
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx        # Navigation bar
│   │   │   │   └── Layout.tsx        # Page layout
│   │   │   └── common/
│   │   │       ├── ProtectedRoute.tsx # Route protection
│   │   │       └── RatingInput.tsx    # Star rating input
│   │   ├── context/
│   │   │   └── AuthContext.tsx       # Auth state management
│   │   ├── services/
│   │   │   ├── api.ts                # Axios instance
│   │   │   ├── authService.ts        # Auth API calls
│   │   │   ├── adminService.ts       # Admin API calls
│   │   │   ├── userService.ts        # User API calls
│   │   │   └── ownerService.ts       # Owner API calls
│   │   ├── hooks/
│   │   │   ├── useAuth.ts            # Auth hook
│   │   │   └── useDebounce.ts        # Debounce hook
│   │   ├── types/
│   │   │   └── index.ts              # TypeScript types
│   │   ├── App.tsx                   # Main app component
│   │   ├── main.tsx                  # Entry point
│   │   └── index.css                 # Global styles
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── .env.example
│
└── README.md
```

## 🚀 Setup Instructions

### Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed and running
- npm or yarn package manager

### 1. Clone the Repository

```bash
cd /Users/shriyasdeshmukh/Desktop/Assignment
cd store-rating-app
```

### 2. Database Setup

Create a PostgreSQL database:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE store_rating_db;

# Exit PostgreSQL
\q
```

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file with your database credentials
# Update DB_PASSWORD with your PostgreSQL password
# Update JWT secrets with secure random strings

# Run database migrations (TypeORM will auto-sync in development)
# Seed the database with sample data
npm run seed
```

### 4. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# The default API URL is already set to http://localhost:5000/api
```

## 🎮 Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

### Access the Application

Open your browser and navigate to `http://localhost:5173`

## 🔑 Default Credentials

After running the seed script, you can login with these credentials:

### Admin User
- **Email**: `admin@example.com`
- **Password**: `Admin@123`

### Store Owner
- **Email**: `robert@techhaven.com`
- **Password**: `Owner@123`

### Normal User
- **Email**: `jennifer@example.com`
- **Password**: `User@123`

## 📚 API Documentation

### Authentication Endpoints

#### POST /api/auth/signup
Register a new normal user.

**Request Body:**
```json
{
  "name": "John Doe Customer Account Name",
  "email": "john@example.com",
  "address": "123 Main Street, City, State 12345",
  "password": "Password@123"
}
```

#### POST /api/auth/login
Login with email and password.

**Request Body:**
```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "name": "System Administrator Account",
      "email": "admin@example.com",
      "role": "ADMIN"
    },
    "accessToken": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

#### POST /api/auth/refresh
Refresh access token.

#### POST /api/auth/logout
Logout user.

#### PUT /api/auth/update-password
Update user password (requires authentication).

### Admin Endpoints (Requires ADMIN role)

#### GET /api/admin/dashboard
Get dashboard statistics.

#### GET /api/admin/users
List all users with filtering and sorting.

**Query Parameters:**
- `name`: Filter by name
- `email`: Filter by email
- `address`: Filter by address
- `role`: Filter by role (ADMIN, STORE_OWNER, NORMAL_USER)
- `sortBy`: Sort field (default: createdAt)
- `sortOrder`: ASC or DESC (default: DESC)
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)

#### GET /api/admin/users/:userId
Get user details.

#### POST /api/admin/users
Create a new user.

#### GET /api/admin/stores
List all stores with filtering and sorting.

#### POST /api/admin/stores
Create a new store with owner.

### User Endpoints (Requires NORMAL_USER role)

#### GET /api/user/stores
List all stores with search.

**Query Parameters:**
- `search`: Search by name or address
- `sortBy`: Sort field
- `sortOrder`: ASC or DESC
- `page`: Page number
- `limit`: Items per page

#### GET /api/user/stores/:storeId
Get store details with user's rating.

#### POST /api/user/ratings
Submit a rating for a store.

**Request Body:**
```json
{
  "storeId": "uuid",
  "rating": 5
}
```

#### PUT /api/user/ratings
Update an existing rating.

### Owner Endpoints (Requires STORE_OWNER role)

#### GET /api/owner/dashboard
Get owner's store dashboard with ratings.

## 🧪 Testing

### Run Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run tests with coverage
npm run test

# Run integration tests
npm run test:integration

# Run tests in watch mode
npm run test:watch
```

## 📝 Validation Rules

### Name
- Minimum: 20 characters
- Maximum: 60 characters

### Address
- Maximum: 400 characters

### Password
- Minimum: 8 characters
- Maximum: 16 characters
- Must contain at least 1 uppercase letter
- Must contain at least 1 special character

### Email
- Must be valid email format

### Rating
- Integer between 1 and 5 (inclusive)

## 🔒 Security Features

- JWT-based authentication with access and refresh tokens
- Password hashing using bcrypt (10 salt rounds)
- Role-based access control (RBAC)
- Input validation on both frontend and backend
- SQL injection prevention through TypeORM
- CORS configuration
- Secure HTTP headers

## 🎨 Frontend Features

- Responsive design with Tailwind CSS
- Role-based navigation
- Protected routes
- Automatic token refresh
- Loading states
- Error handling
- Form validation
- Star rating input
- Search and filter functionality

## 📦 Production Build

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
# Serve the dist folder with a static file server
```

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check database credentials in `.env`
- Verify database exists

### Port Already in Use
- Backend: Change `PORT` in `backend/.env`
- Frontend: Vite will automatically use next available port

### CORS Errors
- Ensure `CORS_ORIGIN` in `backend/.env` matches frontend URL

## 📄 License

MIT

## 👥 Contributors

Built as a full-stack internship coding challenge demonstration.

---

**Note**: This is a complete, production-ready application with all features implemented according to the requirements. All validation rules, role-based access control, sorting, filtering, and authentication flows are fully functional.
