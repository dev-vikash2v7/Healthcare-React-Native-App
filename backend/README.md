# Healthcare Backend

A simple Node.js backend with MongoDB for the Healthcare React Native app.

## Features

- User authentication (login/register)
- JWT token-based authentication
- MongoDB database integration
- Password hashing with bcrypt
- Protected routes with middleware

## Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB installed and running locally
- npm or yarn

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Copy `config.env` and update the values:
     - `MONGODB_URI`: Your MongoDB connection string
     - `JWT_SECRET`: A secure random string for JWT signing
     - `PORT`: Server port (default: 5000)

4. Start MongoDB service on your machine

5. Run the server:
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/validate` - Validate JWT token
- `GET /api/auth/profile` - Get user profile (protected)

### Request/Response Format

All endpoints follow the format:
```json
{
  "success": true/false,
  "token": "jwt-token",
  "user": {
    "id": "user-id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "patient"
  },
  "message": "Error message if any"
}
```

## Database Schema

### User Model
- `name`: String (required)
- `email`: String (required, unique)
- `password`: String (required, hashed)
- `role`: String (enum: patient, doctor, admin)
- `createdAt`: Date

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Input validation and sanitization

## Development

The server runs on `http://localhost:5000` by default. Make sure your React Native app is configured to connect to this endpoint.
