
## Prerequisites

- Node.js (v14 or higher)
- MongoDB installed and running locally
- React Native development environment set up
- Android Studio / Xcode (for mobile development)

## Backend Setup

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Edit `backend/config.env` and update:
- `MONGODB_URI`: Your MongoDB connection string (default: mongodb://localhost:27017/healthcare)
- `JWT_SECRET`: A secure random string for JWT signing
- `PORT`: Server port (default: 5000)

### 3. Start MongoDB

Make sure MongoDB is running on your machine. You can start it with:
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
```

### 4. Setup Database

```bash
cd backend
npm run setup
```

This will create a test user:
- Email: demo@healthcare.com
- Password: password123

### 5. Start Backend Server

```bash
# Development mode (auto-restart on changes)
npm run dev

# Or production mode
npm start
```

The backend will run on `http://localhost:5000`

## Frontend Setup

### 1. Install Frontend Dependencies

```bash
# From project root
npm install
# or
yarn install
```

### 2. Update API Configuration

The frontend is already configured to connect to `http://localhost:5000/api`. If you change the backend port, update:
- `src/utils/api.ts` - BASE_URL
- `src/services/authService.ts` - baseUrl

### 3. Run React Native App

```bash
# Start Metro bundler
npx react-native start

# Run on Android
npx react-native run-android

# Run on iOS
npx react-native run-ios
```
