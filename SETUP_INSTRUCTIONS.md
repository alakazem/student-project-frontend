# Coinbase Clone - Full Stack Application

A full-stack cryptocurrency platform built with React, Node.js, and MongoDB. Features JWT-based authentication, user profiles, and a dynamic cryptocurrency marketplace.

## Project Structure

```
.
├── src/                    # Frontend (React + Vite)
├── backend/               # Backend (Node.js + Express + MongoDB)
├── package.json           # Frontend dependencies
└── backend/package.json   # Backend dependencies
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (runs locally or in the cloud - Atlas recommended)
- npm or yarn

## Installation & Setup

### 1. Frontend Setup

```bash
# Install frontend dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file and configure
cp .env.example .env  # Or create manually

# Start the development server
npm run dev
```

The backend API will be available at `http://localhost:5000`

## Backend Configuration

### Environment Variables (.env)

```env
MONGODB_URI=mongodb://localhost:27017/coinbase-clone
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### MongoDB Setup

**Option 1: Local MongoDB**
```bash
# Install MongoDB Community Edition
# macOS with Homebrew:
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB:
brew services start mongodb-community
```

**Option 2: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Update `MONGODB_URI` in `.env`

## Features Implemented

### Authentication System (JWT-Based)

#### 1. **Register** (`POST /api/auth/register`)
- Create user account with name, email, and password
- Password is hashed using bcryptjs
- Returns JWT token in HTTP-only cookie
- Response includes user data and token

#### 2. **Login** (`POST /api/auth/login`)
- Authenticate using email and password
- JWT token stored in HTTP-only cookies
- Returns user data and token

#### 3. **Get Profile** (`GET /api/auth/profile`)
- Protected route - requires valid JWT
- Returns authenticated user's profile data
- Includes name, email, and account creation date

#### 4. **Logout** (`POST /api/auth/logout`)
- Protected route
- Clears authentication cookie
- Invalidates session

### User Profile Page

- **Route**: `/profile`
- **Access**: Protected (authenticated users only)
- **Features**:
  - Display user name and email
  - Show account creation date
  - Account status information
  - Logout functionality

### Cryptocurrency Management

#### 1. **Get All Cryptocurrencies** (`GET /api/crypto`)
- Fetch all available cryptocurrencies
- Returns list sorted by creation date (newest first)

#### 2. **Get Top Gainers** (`GET /api/crypto/gainers`)
- Fetch cryptocurrencies with highest 24h percentage change
- Supports limit parameter (default: 10)
- Used for "Gainers" category filter

#### 3. **Get New Listings** (`GET /api/crypto/new`)
- Fetch most recently added cryptocurrencies
- Supports limit parameter (default: 10)
- Used for "New" category filter

#### 4. **Create Cryptocurrency** (`POST /api/crypto`)
- Protected route - requires JWT
- Create new cryptocurrency entry
- Fields: name, symbol (unique), price, image URL, 24h change percentage
- Returns created cryptocurrency object

#### 5. **Get Single Cryptocurrency** (`GET /api/crypto/:id`)
- Fetch specific cryptocurrency by ID
- Used for asset detail pages

#### 6. **Update Cryptocurrency** (`PUT /api/crypto/:id`)
- Protected route - requires JWT
- Update cryptocurrency information
- Supports partial updates

#### 7. **Delete Cryptocurrency** (`DELETE /api/crypto/:id`)
- Protected route - requires JWT
- Remove cryptocurrency from database

## Database Models

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Cryptocurrency Schema
```javascript
{
  name: String (required),
  symbol: String (required, unique, uppercase),
  price: Number (required),
  image: String (required),
  change24h: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints Summary

| Method | Endpoint | Protection | Description |
|--------|----------|-----------|-------------|
| POST | `/api/auth/register` | Public | Create new account |
| POST | `/api/auth/login` | Public | Login user |
| GET | `/api/auth/profile` | Protected | Get user profile |
| POST | `/api/auth/logout` | Protected | Logout user |
| GET | `/api/crypto` | Public | Get all cryptocurrencies |
| GET | `/api/crypto/gainers` | Public | Get top gainers |
| GET | `/api/crypto/new` | Public | Get new listings |
| GET | `/api/crypto/:id` | Public | Get single crypto |
| POST | `/api/crypto` | Protected | Create cryptocurrency |
| PUT | `/api/crypto/:id` | Protected | Update cryptocurrency |
| DELETE | `/api/crypto/:id` | Protected | Delete cryptocurrency |

## Frontend Pages

### Authentication Pages
- `/signin` - Login page
- `/signup` - Registration page
- `/profile` - User profile (protected)

### Public Pages
- `/` - Home page
- `/explore` - Browse all cryptocurrencies
- `/assets/:symbol` - Cryptocurrency details

## Security Features

1. **Password Security**
   - Passwords hashed with bcryptjs (10-salt rounds)
   - Never stored or transmitted in plain text

2. **JWT Authentication**
   - HTTP-only cookies (CSRF protection)
   - Automatic expiration (7 days by default)
   - Token verification on protected routes

3. **Input Validation**
   - Email format validation
   - Required field checks
   - Duplicate email prevention

4. **CORS Configuration**
   - Frontend origin whitelisted
   - Credentials enabled for cookies

## Testing the API

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get Profile (with token)
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN"

# Get all cryptos
curl -X GET http://localhost:5000/api/crypto

# Add crypto (with token)
curl -X POST http://localhost:5000/api/crypto \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"name":"Bitcoin","symbol":"BTC","price":68000,"image":"url","change24h":2.5}'
```

### Using Postman

1. Import the API endpoints into Postman
2. Set up environment variables for `BASE_URL` and `TOKEN`
3. Test each endpoint
4. Check response headers for `Set-Cookie` (JWT token)

## Development Workflow

### Frontend Development
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Backend Development
```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start in production mode
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `brew services list` (macOS)
- Check connection string in `.env`
- Verify MongoDB URI format

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### CORS Errors
- Ensure `FRONTEND_URL` in backend `.env` matches frontend URL
- Check CORS configuration in `server.js`

### Authentication Issues
- Clear browser cookies for localhost
- Check `JWT_SECRET` is consistent
- Verify token expiration time in `.env`

## Next Steps / Future Enhancements

1. **Email Verification**
   - Implement email confirmation on registration
   - Add email-based password reset

2. **Trading Features**
   - Add buy/sell order functionality
   - Portfolio tracking
   - Transaction history

3. **Advanced Charts**
   - Price history charts
   - Technical analysis indicators
   - Real-time price updates with WebSockets

4. **Payment Integration**
   - Stripe/PayPal integration
   - Credit card support

5. **Admin Panel**
   - Manage cryptocurrencies
   - User management
   - Analytics dashboard

6. **Mobile App**
   - React Native mobile application
   - Push notifications

## Deployment

### Backend Deployment (Heroku Example)
```bash
cd backend
heroku create your-app-name
git push heroku main
```

### Frontend Deployment (Vercel)
```bash
npm install -g vercel
vercel
```

## License

MIT License - Feel free to use this project for learning and development purposes.

## Support

For issues or questions, please create an issue in the repository or contact the development team.
