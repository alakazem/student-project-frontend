# Installation Checklist - Coinbase Clone Full Stack

Use this checklist to verify your installation and setup.

## ✅ Pre-Installation Requirements

- [ ] Node.js v14+ installed (check: `node --version`)
- [ ] npm installed (check: `npm --version`)
- [ ] MongoDB installed or Atlas account created
- [ ] MongoDB running locally or connection string ready

## ✅ Backend Files & Structure

### Backend Directory
- [ ] `backend/` folder exists
- [ ] `backend/server.js` exists
- [ ] `backend/package.json` exists with dependencies:
  - [ ] express
  - [ ] mongoose
  - [ ] bcryptjs
  - [ ] jsonwebtoken
  - [ ] dotenv
  - [ ] cors
  - [ ] cookie-parser

### Backend Configuration
- [ ] `backend/.env` file created with:
  - [ ] `MONGODB_URI` set
  - [ ] `JWT_SECRET` set
  - [ ] `PORT=5000`
  - [ ] `FRONTEND_URL=http://localhost:5173`

### Backend Models
- [ ] `backend/models/User.js` exists
- [ ] `backend/models/Cryptocurrency.js` exists

### Backend Controllers
- [ ] `backend/controllers/authController.js` exists with:
  - [ ] `register` function
  - [ ] `login` function
  - [ ] `getProfile` function
  - [ ] `logout` function
- [ ] `backend/controllers/cryptoController.js` exists with:
  - [ ] `getAllCryptos` function
  - [ ] `getTopGainers` function
  - [ ] `getNewListings` function
  - [ ] `createCrypto` function
  - [ ] `getCryptoById` function
  - [ ] `updateCrypto` function
  - [ ] `deleteCrypto` function

### Backend Routes
- [ ] `backend/routes/auth.js` exists with routes:
  - [ ] POST /register
  - [ ] POST /login
  - [ ] GET /profile
  - [ ] POST /logout
- [ ] `backend/routes/crypto.js` exists with routes:
  - [ ] GET /
  - [ ] GET /gainers
  - [ ] GET /new
  - [ ] GET /:id
  - [ ] POST / (protected)
  - [ ] PUT /:id (protected)
  - [ ] DELETE /:id (protected)

### Backend Middleware
- [ ] `backend/middleware/auth.js` exists
- [ ] JWT verification middleware implemented

### Backend Database Config
- [ ] `backend/config/db.js` exists
- [ ] MongoDB connection configured

## ✅ Frontend Files & Updates

### New Files
- [ ] `src/services/api.js` exists with all API methods
- [ ] `src/components/common/ProtectedRoute.jsx` exists
- [ ] `src/pages/Profile.jsx` exists

### Updated Core Files
- [ ] `src/context/AuthContext.jsx` uses backend API
- [ ] `src/pages/SignIn.jsx` simplified for backend
- [ ] `src/pages/SignUp.jsx` simplified for backend
- [ ] `src/pages/Explore.jsx` fetches from backend
- [ ] `src/App.jsx` has `/profile` route with ProtectedRoute

### Routing Setup
- [ ] `/signin` route exists
- [ ] `/signup` route exists
- [ ] `/profile` route exists and protected
- [ ] `/explore` route exists

## ✅ Installation Steps

### Backend Setup
```bash
# Navigate to backend
cd backend

# Install dependencies
npm install
# Did it complete without errors? ✅

# Check .env file exists
ls -la | grep .env
# Did you see .env file? ✅

# Test MongoDB connection by starting server
npm run dev
# Does it say "Server running on port 5000"? ✅
# Does it say "MongoDB Connected"? ✅
```

### Frontend Setup
```bash
# From root directory, install dependencies
npm install
# Did it complete without errors? ✅

# Check all new files exist
ls -la src/services/api.js
ls -la src/components/common/ProtectedRoute.jsx
ls -la src/pages/Profile.jsx
# Do all three files exist? ✅
```

## ✅ Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Verify:
- [ ] "Server running on port 5000" message appears
- [ ] "MongoDB Connected: localhost" (or Atlas URL) appears
- [ ] No error messages

### Terminal 2 - Frontend
```bash
npm run dev
```
Verify:
- [ ] "Local: http://localhost:5173/" appears
- [ ] No error messages in console

## ✅ Testing Core Features

### Test 1: Sign Up
1. [ ] Navigate to http://localhost:5173/signup
2. [ ] Enter name: "Test User"
3. [ ] Enter email: "test@example.com"
4. [ ] Enter password: "password123"
5. [ ] Click "Create account"
Verify:
- [ ] Page shows loading spinner briefly
- [ ] Page redirects to home
- [ ] No error messages in console

### Test 2: View Profile (Logged In)
1. [ ] Navigate to http://localhost:5173/profile
2. [ ] You should be logged in from signup
Verify:
- [ ] Page displays "Test User"
- [ ] Page displays "test@example.com"
- [ ] Account created date is shown
- [ ] No error messages

### Test 3: Sign Out & Login
1. [ ] Click "Logout" button on profile
2. [ ] Navigate to http://localhost:5173/profile
3. [ ] Should redirect to signin
Verify:
- [ ] Redirected to /signin page ✅

### Test 4: Login
1. [ ] Fill in email: "test@example.com"
2. [ ] Fill in password: "password123"
3. [ ] Click "Sign in"
Verify:
- [ ] Redirects to home page ✅
- [ ] Profile is accessible again ✅

### Test 5: Browse Cryptocurrencies
1. [ ] Navigate to http://localhost:5173/explore
2. [ ] Wait for data to load
Verify:
- [ ] Table appears with cryptocurrency data
- [ ] "All", "Gainers", "New" filters work
- [ ] Search functionality works
- [ ] No error messages in console

## ✅ API Testing

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```
Should return: `{"success":true,"message":"Server is running"}`

### Test Register Endpoint
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```
Should return user data and token: ✅

### Test Get All Cryptos
```bash
curl http://localhost:5000/api/crypto
```
Should return array of cryptocurrencies: ✅

## ✅ MongoDB Verification

### Check if Collections Exist
```bash
# Using mongosh (MongoDB shell)
mongosh
use coinbase-clone
db.users.find()      # Should show your test user
db.cryptocurrencies.find()  # Should show cryptos if any
```
Verify:
- [ ] You can see collections
- [ ] Data is being stored properly

## ✅ Common Issues Check

### Issue: Backend won't start
- [ ] MongoDB running? (`brew services list` on macOS)
- [ ] Port 5000 available? (`lsof -i :5000`)
- [ ] .env file configured correctly?

### Issue: Frontend can't connect to backend
- [ ] Backend server running on :5000?
- [ ] Check browser console for CORS errors
- [ ] FRONTEND_URL in backend/.env matches?

### Issue: Login not working
- [ ] User created in database?
- [ ] MongoDB running?
- [ ] JWT_SECRET set in .env?
- [ ] Check backend console for errors

### Issue: Explore page empty
- [ ] Add sample cryptocurrencies to database
- [ ] Check browser console for API errors
- [ ] Check backend API response

## ✅ Final Verification

### Code Quality
- [ ] No console.error messages in browser
- [ ] No console.error messages in terminal
- [ ] No red warnings from eslint

### Functionality
- [ ] Full signup → login → profile → logout flow works
- [ ] Explore page loads and displays cryptos
- [ ] Protected routes redirect when not logged in
- [ ] All API endpoints respond with proper error codes

### Security
- [ ] Password hashing working (check DB)
- [ ] JWT tokens generated on login
- [ ] Profile page requires authentication
- [ ] HTTP-only cookies set (check browser Dev Tools → Application → Cookies)

## ✅ Deployment Readiness

When ready for production:
- [ ] Change JWT_SECRET to a strong random string
- [ ] Set NODE_ENV to 'production'
- [ ] Set secure: true in cookie options for HTTPS
- [ ] Update FRONTEND_URL to production domain
- [ ] Store sensitive data in environment variables
- [ ] Enable HTTPS on production server

## 🚀 You're Ready!

If all checkboxes are marked, your application is:
- ✅ Fully installed
- ✅ Properly configured
- ✅ Functionally complete
- ✅ Ready for use

## 📝 Next Steps

1. **Add Sample Data**
   - Create cryptocurrencies through API or frontend
   - Test all filtering options

2. **Customize**
   - Modify styling with Tailwind CSS
   - Add more cryptocurrency fields
   - Implement additional features

3. **Deploy**
   - Backend to Heroku / Railway / AWS
   - Frontend to Vercel / Netlify
   - Database to MongoDB Atlas

4. **Monitor**
   - Set up error tracking (Sentry)
   - Monitor API performance
   - Track user analytics

---

**Checklist Completion**: [____/____] items checked

Print this document and mark items as you complete them!
