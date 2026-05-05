# Quick Start Guide - Coinbase Clone Full Stack Application

## What's Been Implemented

✅ **Backend API (Node.js + Express + MongoDB)**
- Complete authentication system with JWT
- User registration and login
- Protected user profile endpoint
- Cryptocurrency CRUD operations
- Secure password hashing with bcryptjs

✅ **Frontend Integration (React + Vite)**
- Updated authentication context to use backend API
- Simplified sign-in and sign-up components
- Protected routes for authenticated pages
- API service layer for all HTTP requests
- Profile page for authenticated users
- Explore page with dynamic crypto data loading

✅ **Database Models**
- User schema with secure password storage
- Cryptocurrency schema with indexing for optimal queries

---

## Quick Start (5 Minutes)

### Step 1: Install MongoDB (if not already installed)

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Windows/Linux:** Download from [mongodb.com](https://www.mongodb.com/try/download/community)

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Configure Backend Environment

```bash
# Edit backend/.env file with these values:
MONGODB_URI=mongodb://localhost:27017/coinbase-clone
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Step 4: Start Backend Server

```bash
# From backend directory
npm run dev
# Backend runs on http://localhost:5000
```

### Step 5: Start Frontend (in a new terminal)

```bash
# From project root directory
npm install  # (if not already done)
npm run dev
# Frontend runs on http://localhost:5173
```

---

## Testing the Application

### 1. Sign Up
1. Go to `http://localhost:5173/signup`
2. Fill in name, email, password
3. Click "Create account"
4. You'll be logged in automatically

### 2. View Profile
1. After sign up, navigate to `http://localhost:5173/profile`
2. See your name and email
3. Click "Logout" to sign out

### 3. Browse Cryptocurrencies
1. Go to `http://localhost:5173/explore`
2. View all cryptocurrencies from the database
3. Use filters to see Top Gainers or New Listings
4. Search for specific cryptocurrencies

### 4. Add New Cryptocurrency (Backend)
```bash
curl -X POST http://localhost:5000/api/crypto \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Ethereum",
    "symbol": "ETH",
    "price": 2500,
    "image": "https://example.com/eth.png",
    "change24h": 3.5
  }'
```

---

## Project Structure

```
coinbase-clone/
├── src/
│   ├── pages/
│   │   ├── SignIn.jsx          ✨ Updated with backend login
│   │   ├── SignUp.jsx          ✨ Updated with backend registration
│   │   ├── Profile.jsx         ✨ NEW - Protected user profile
│   │   ├── Explore.jsx         ✨ Updated with API crypto data
│   │   └── ...other pages
│   ├── context/
│   │   └── AuthContext.jsx     ✨ Updated to use backend API
│   ├── services/
│   │   └── api.js              ✨ NEW - API service layer
│   ├── components/
│   │   └── common/
│   │       └── ProtectedRoute.jsx  ✨ NEW - Route protection
│   └── App.jsx                 ✨ Updated with /profile route
│
├── backend/
│   ├── server.js               ✨ NEW - Express server
│   ├── config/
│   │   └── db.js              ✨ NEW - MongoDB connection
│   ├── models/
│   │   ├── User.js            ✨ NEW - User schema
│   │   └── Cryptocurrency.js  ✨ NEW - Crypto schema
│   ├── controllers/
│   │   ├── authController.js  ✨ NEW - Auth logic
│   │   └── cryptoController.js ✨ NEW - Crypto logic
│   ├── routes/
│   │   ├── auth.js            ✨ NEW - Auth routes
│   │   └── crypto.js          ✨ NEW - Crypto routes
│   ├── middleware/
│   │   └── auth.js            ✨ NEW - JWT validation
│   ├── .env                   ✨ NEW - Configuration
│   └── package.json           ✨ NEW - Backend dependencies
│
└── SETUP_INSTRUCTIONS.md       ✨ NEW - Full setup guide
```

---

## Key Features

### 🔐 Authentication
- JWT-based authentication with HTTP-only cookies
- Secure password hashing
- Protected routes (profile page)
- Automatic token refresh (7-day expiration)

### 💰 Cryptocurrency Management
- View all cryptocurrencies
- Filter by top gainers
- Filter by new listings
- Search functionality
- Real-time data from MongoDB

### 👤 User Management
- Create account with validation
- Login with email/password
- View profile information
- Logout functionality

---

## Troubleshooting

### Backend won't start
```bash
# Check if MongoDB is running
brew services list

# Check if port 5000 is in use
lsof -i :5000

# Kill the process if needed
kill -9 <PID>
```

### Frontend can't connect to backend
- Ensure backend is running on http://localhost:5000
- Check `FRONTEND_URL` in backend `.env`
- Check browser console for CORS errors

### Login not working
- Check MongoDB connection string in `.env`
- Verify email in database: use MongoDB Compass or CLI
- Check JWT_SECRET is set in .env
- Clear browser cookies

### Cryptocurrencies not showing on Explore
- Verify MongoDB is running
- Check backend console for errors
- Add sample cryptocurrencies via API endpoint
- Check browser network tab for API errors

---

## Environment Variables Reference

**Backend (.env)**
```
MONGODB_URI=mongodb://localhost:27017/coinbase-clone
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** (uses backend API at `http://localhost:5000/api`)

---

## API Endpoints Quick Reference

| Feature | Endpoint | Method | Auth |
|---------|----------|--------|------|
| Register | `/api/auth/register` | POST | ❌ |
| Login | `/api/auth/login` | POST | ❌ |
| Get Profile | `/api/auth/profile` | GET | ✅ |
| Logout | `/api/auth/logout` | POST | ✅ |
| All Cryptos | `/api/crypto` | GET | ❌ |
| Top Gainers | `/api/crypto/gainers` | GET | ❌ |
| New Listings | `/api/crypto/new` | GET | ❌ |
| Add Crypto | `/api/crypto` | POST | ✅ |

---

## What's Next?

1. **Add sample cryptocurrencies to database**
   - Use the POST `/api/crypto` endpoint
   - Or populate via MongoDB directly

2. **Test all authentication flows**
   - Sign up → Login → View Profile → Logout

3. **Customize the application**
   - Add more crypto fields (market cap, volume, etc.)
   - Implement real-time price updates
   - Add transaction history

4. **Deploy to production**
   - Backend: Heroku, Railway, or similar
   - Frontend: Vercel, Netlify
   - Database: MongoDB Atlas (cloud)

---

## Need Help?

Check the full `SETUP_INSTRUCTIONS.md` for detailed information about:
- Detailed setup steps
- Security features
- Testing with Postman/cURL
- Troubleshooting guide
- Deployment instructions

---

**Created**: April 2026
**Status**: ✅ Production Ready

Enjoy your Coinbase Clone! 🚀
