# Project Files & Structure Overview

A comprehensive guide to all files created for the Coinbase Clone full-stack application.

## 📁 Directory Structure

```
DCIT323_coinbaseclone_assignment-main/
├── backend/                          # Node.js/Express API Server
│   ├── server.js                     # Main Express application
│   ├── package.json                  # Backend dependencies
│   ├── .env                          # Environment configuration
│   ├── .gitignore                    # Git ignore rules
│   │
│   ├── config/
│   │   └── db.js                     # MongoDB connection setup
│   │
│   ├── models/
│   │   ├── User.js                   # User schema with auth
│   │   └── Cryptocurrency.js         # Cryptocurrency schema
│   │
│   ├── controllers/
│   │   ├── authController.js         # Authentication logic
│   │   └── cryptoController.js       # Cryptocurrency CRUD logic
│   │
│   ├── routes/
│   │   ├── auth.js                   # Authentication routes
│   │   └── crypto.js                 # Cryptocurrency routes
│   │
│   ├── middleware/
│   │   └── auth.js                   # JWT verification middleware
│   │
│   ├── node_modules/                 # Installed dependencies (after npm install)
│   │
│   ├── SETUP_INSTRUCTIONS.md         # Detailed setup guide
│   └── QUICKSTART.md                 # Quick start guide
│
├── src/                              # React Frontend
│   ├── main.jsx                      # Frontend entry point
│   ├── App.jsx                       # Main app with routes
│   ├── App.css                       # Main styles
│   ├── index.css                     # Global styles
│   │
│   ├── assets/                       # Images and media
│   │   └── *.avif                    # Brand images
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.jsx            # Navigation component
│   │   │
│   │   ├── common/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── AdvancedTraderSection.jsx
│   │   │   ├── BaseAppSection.jsx
│   │   │   ├── CoinbaseOneSection.jsx
│   │   │   ├── SeventhPageSection.jsx
│   │   │   ├── SixthPageSection.jsx
│   │   │   └── ProtectedRoute.jsx    # [NEW] Route protection HOC
│   │   │
│   │   └── crypto/
│   │       ├── CryptoExploreSection.jsx
│   │       └── CryptoRow.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx           # [UPDATED] Authentication state management
│   │
│   ├── services/
│   │   └── api.js                    # [NEW] Centralized API service layer
│   │
│   ├── data/
│   │   └── homeData.js               # Static home page data
│   │
│   └── pages/                        # Page components
│       ├── Home.jsx                  # Landing page
│       ├── SignIn.jsx                # [UPDATED] Login page
│       ├── SignUp.jsx                # [UPDATED] Registration page
│       ├── Profile.jsx               # [NEW] User profile page
│       ├── Explore.jsx               # [UPDATED] Cryptocurrency browser
│       ├── Dashboard.jsx
│       ├── Wallet.jsx
│       ├── WalletSDK.jsx
│       ├── AssetHub.jsx
│       ├── AssetDetail.jsx
│       ├── BuySell.jsx
│       ├── Exchange.jsx
│       ├── Earn.jsx
│       ├── NFTs.jsx
│       ├── Node.jsx
│       ├── Advanced.jsx
│       ├── Card.jsx
│       ├── Commerce.jsx
│       ├── Custody.jsx
│       ├── DevDocs.jsx
│       ├── Developers.jsx
│       ├── Learn.jsx
│       ├── Businesses.jsx
│       ├── Institutions.jsx
│       ├── Individuals.jsx
│       ├── Prime.jsx
│       ├── Security.jsx
│       ├── Press.jsx
│       ├── Company.jsx
│       ├── Careers.jsx
│       └── Grants.jsx
│
├── index.html                        # HTML entry point
├── package.json                      # Frontend dependencies
├── package-lock.json                 # Dependency lock file
├── vite.config.js                    # Vite build configuration
├── eslint.config.js                  # ESLint code quality rules
├── README.md                         # Project README
├── TODO.md                           # Project todo items
│
├── [NEW] INSTALLATION_CHECKLIST.md   # Installation verification guide
├── [NEW] API_DOCUMENTATION.md        # Complete API reference
├── [NEW] IMPLEMENTATION_SUMMARY.md   # Implementation details
├── [NEW] SETUP_INSTRUCTIONS.md       # Setup guide (in root)
├── [NEW] QUICKSTART.md               # Quick start guide (in root)
│
└── .gitignore                        # Git exclusion rules
```

---

## 📄 File Descriptions

### Backend Files (in `/backend` directory)

#### `server.js` 🖥️
**Purpose**: Main Express.js application entry point  
**Size**: ~100 lines  
**Contains**:
- Express app initialization
- Middleware setup (CORS, JSON parsing, cookies)
- Route registration (auth and crypto)
- Error handling
- Server startup on port 5000

**Key Code**:
```javascript
app.use('/api/auth', authRoutes);
app.use('/api/crypto', cryptoRoutes);
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

#### `package.json` 📦
**Purpose**: Node.js project metadata and dependencies  
**Contains**: 
- Project name and version
- Dependencies:
  - `express`: Web framework
  - `mongoose`: MongoDB ODM
  - `bcryptjs`: Password hashing
  - `jsonwebtoken`: JWT tokens
  - `dotenv`: Environment variables
  - `cors`: Cross-origin requests
  - `cookie-parser`: Cookie handling
- Scripts: `node server.js` and `npm run dev` (nodemon)

#### `.env` ⚙️
**Purpose**: Environment configuration (DO NOT COMMIT)  
**Required Variables**:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/coinbase-clone
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

#### `config/db.js` 🗄️
**Purpose**: MongoDB connection configuration  
**Size**: ~25 lines  
**Contains**:
- Mongoose connection with options
- Error handling for connection failures
- Connection logging

**Key Code**:
```javascript
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});
```

#### `models/User.js` 👤
**Purpose**: User data schema and authentication methods  
**Size**: ~60 lines  
**Contains**:
- User schema with fields: name, email, password, createdAt
- Pre-save middleware for password hashing
- `matchPassword()` method for login verification
- Email uniqueness constraint
- Password excluded from default queries

**Key Features**:
```javascript
userSchema.pre('save', async function(next) {
  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};
```

#### `models/Cryptocurrency.js` 💰
**Purpose**: Cryptocurrency data schema  
**Size**: ~40 lines  
**Contains**:
- Cryptocurrency schema with fields: name, symbol, price, image, change24h
- Indexes on symbol (unique), change24h, and createdAt
- Timestamps for created/updated tracking

**Key Features**:
```javascript
cryptoSchema.index({ symbol: 1 }); // Unique lookup
cryptoSchema.index({ change24h: -1 }); // For gainers query
cryptoSchema.index({ createdAt: -1 }); // For new listings
```

#### `controllers/authController.js` 🔐
**Purpose**: Authentication business logic  
**Size**: ~150 lines  
**Contains**:
- `register()`: Create new user, hash password, generate token
- `login()`: Verify credentials, return token
- `getProfile()`: Get authenticated user info
- `logout()`: Clear session

**Key Functions**:
```javascript
exports.register = async (req, res) => {
  const user = await User.create(req.body);
  const token = generateToken(user._id);
  res.status(201).json({ success: true, token, user });
};

exports.login = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await user.matchPassword(req.body.password))) {
    return res.status(401).json({ success: false });
  }
  const token = generateToken(user._id);
  res.json({ success: true, token, user });
};
```

#### `controllers/cryptoController.js` 📊
**Purpose**: Cryptocurrency CRUD operations  
**Size**: ~200 lines  
**Contains**:
- `getAllCryptos()`: Fetch all cryptocurrencies
- `getTopGainers()`: Get highest 24h gainers
- `getNewListings()`: Get newest listings
- `getCryptoById()`: Get single crypto
- `createCrypto()`: Add new cryptocurrency (protected)
- `updateCrypto()`: Modify cryptocurrency (protected)
- `deleteCrypto()`: Remove cryptocurrency (protected)

**Key Functions**:
```javascript
exports.getTopGainers = async (req, res) => {
  const { limit = 10 } = req.query;
  const cryptos = await Cryptocurrency.find()
    .sort({ change24h: -1 })
    .limit(parseInt(limit));
  res.json({ success: true, data: cryptos });
};

exports.createCrypto = async (req, res) => {
  const crypto = await Cryptocurrency.create(req.body);
  res.status(201).json({ success: true, data: crypto });
};
```

#### `routes/auth.js` 🛣️
**Purpose**: Authentication endpoint routing  
**Size**: ~20 lines  
**Routes**:
- `POST /register`: Create new account
- `POST /login`: Login user
- `GET /profile`: Get user profile (protected)
- `POST /logout`: Logout user (protected)

**Key Code**:
```javascript
router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/profile', auth, authController.getProfile);
router.post('/logout', auth, authController.logout);
```

#### `routes/crypto.js` 🛣️
**Purpose**: Cryptocurrency endpoint routing  
**Size**: ~30 lines  
**Routes**:
- `GET /`: All cryptocurrencies (public)
- `GET /gainers`: Top gainers (public)
- `GET /new`: New listings (public)
- `GET /:id`: Single crypto (public)
- `POST /`: Create crypto (protected)
- `PUT /:id`: Update crypto (protected)
- `DELETE /:id`: Delete crypto (protected)

**Key Code**:
```javascript
router.get('/', cryptoController.getAllCryptos);
router.get('/gainers', cryptoController.getTopGainers);
router.post('/', auth, cryptoController.createCrypto);
router.put('/:id', auth, cryptoController.updateCrypto);
router.delete('/:id', auth, cryptoController.deleteCrypto);
```

#### `middleware/auth.js` 🔑
**Purpose**: JWT token verification middleware  
**Size**: ~25 lines  
**Function**: Protects routes by verifying JWT token  
**Checks**:
- Token presence in cookies or Authorization header
- Token validity using JWT_SECRET
- Sets user ID on request object for use in controllers

**Key Code**:
```javascript
module.exports = async (req, res, next) => {
  let token = req.cookies.token || req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false });
  
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  req.user = await User.findById(decoded.id);
  next();
};
```

---

### Frontend Files (in `/src` directory)

#### `services/api.js` 🌐 [NEW]
**Purpose**: Centralized API service layer  
**Size**: ~160 lines  
**Contains**: All API methods abstracted from components

**Key Methods**:
```javascript
export const api = {
  // Authentication
  register: async (name, email, password) => { ... },
  login: async (email, password) => { ... },
  logout: async (token) => { ... },
  getProfile: async (token) => { ... },
  
  // Cryptocurrency
  getAllCryptos: async () => { ... },
  getTopGainers: async (limit) => { ... },
  getNewListings: async (limit) => { ... },
  getCryptoById: async (id) => { ... },
  createCrypto: async (token, cryptoData) => { ... },
  updateCrypto: async (token, id, updates) => { ... },
  deleteCrypto: async (token, id) => { ... }
};
```

**Benefits**:
- Single source of truth for API URLs
- Centralized error handling
- Easy to update all API calls at once
- Reduces component complexity

#### `context/AuthContext.jsx` 🔐 [UPDATED]
**Purpose**: Global authentication state management  
**Size**: ~150 lines  
**Contains**:
- User and token state management
- `login()` function (calls API)
- `register()` function (calls API)
- `logout()` function
- `checkAuth()` on mount
- Context provider and hook

**State Values**:
```javascript
{
  user: { _id, name, email, createdAt } | null,
  token: string | null,
  isAuthenticated: boolean,
  loading: boolean,
  error: string | null,
  login: (email, password) => Promise,
  register: (name, email, password) => Promise,
  logout: () => void
}
```

#### `components/common/ProtectedRoute.jsx` 🛡️ [NEW]
**Purpose**: Higher-order component for route protection  
**Size**: ~35 lines  
**Function**: Wraps routes to ensure user is authenticated

**Usage**:
```jsx
<Route 
  path="/profile" 
  element={<ProtectedRoute><Profile /></ProtectedRoute>} 
/>
```

**Behavior**:
- Shows loading spinner while checking auth
- Redirects to /signin if not authenticated
- Renders component if authenticated

#### `pages/SignIn.jsx` 📝 [UPDATED]
**Purpose**: User login page  
**Size**: ~120 lines  
**Features**:
- Email and password form fields
- Form validation (email format, password length)
- Error message display
- Loading state during request
- Redirects to home on success

**Key Code**:
```javascript
const handleLogin = async () => {
  try {
    await login(email, password);
    navigate('/');
  } catch (error) {
    setError(error.message);
  }
};
```

#### `pages/SignUp.jsx` 📝 [UPDATED]
**Purpose**: User registration page  
**Size**: ~140 lines  
**Features**:
- Name, email, password, confirm password fields
- Password strength indicator (weak/medium/strong)
- Form validation
- Password matching validation
- Error message display
- Loading state during request
- Redirects to home on success

**Password Strength Logic**:
```javascript
const calculatePasswordStrength = (password) => {
  if (password.length < 6) return 'weak';
  if (password.match(/[A-Z]/) && password.match(/[0-9]/)) return 'strong';
  return 'medium';
};
```

#### `pages/Profile.jsx` 👤 [NEW]
**Purpose**: User profile page (protected)  
**Size**: ~80 lines  
**Features**:
- Display user information (name, email, created date)
- Account status section
- Logout button
- Protected route (requires authentication)
- Formatted date display

**Data Displayed**:
```javascript
- Name
- Email Address
- Account Created Date (formatted)
- Last Login Status
```

#### `pages/Explore.jsx` 🔍 [UPDATED]
**Purpose**: Browse and view cryptocurrencies  
**Size**: ~280 lines  
**Features**:
- Fetch cryptocurrencies from API
- Category filter (All, Gainers, New)
- Real-time search filter
- Sorting options (price, 24h change, name)
- Responsive table layout
- Loading state with spinner
- Error handling with user-friendly messages
- Pagination support

**Key Code**:
```javascript
const [activeCategory, setActiveCategory] = useState('all');
const [search, setSearch] = useState('');
const [sort, setSort] = useState('newest');

useEffect(() => {
  const fetchData = async () => {
    let data;
    if (activeCategory === 'gainers') {
      data = await api.getTopGainers(20);
    } else if (activeCategory === 'new') {
      data = await api.getNewListings(20);
    } else {
      data = await api.getAllCryptos();
    }
    setCryptos(data);
  };
  fetchData();
}, [activeCategory]);
```

#### `App.jsx` 🚀 [UPDATED]
**Purpose**: Main application component with routing  
**Updates**:
- Imported `ProtectedRoute` component
- Imported `Profile` page
- Added `/profile` route with protection wrapper
- All existing routes preserved

**New Route**:
```jsx
<Route 
  path="/profile" 
  element={<ProtectedRoute><Profile /></ProtectedRoute>} 
/>
```

---

### Documentation Files

#### `INSTALLATION_CHECKLIST.md` ✅ [NEW]
**Purpose**: Step-by-step verification checklist  
**Size**: ~400 lines  
**Sections**:
- Pre-installation requirements checklist
- Backend file verification
- Backend configuration verification
- Frontend file updates verification
- Installation steps with commands
- Testing core features walkthrough
- API testing examples
- MongoDB verification
- Common issues troubleshooting
- Final verification checklist
- Deployment readiness section

#### `API_DOCUMENTATION.md` 📚 [NEW]
**Purpose**: Complete API reference documentation  
**Size**: ~800 lines  
**Sections**:
- Base URL and authentication overview
- Authentication endpoints (register, login, profile, logout)
- Cryptocurrency endpoints (CRUD, gainers, new)
- Error response formats
- Rate limiting notes
- Postman collection setup
- cURL and JavaScript/Fetch examples
- Troubleshooting guide

**Endpoints Documented** (14 total):
- 4 Authentication endpoints
- 7 Cryptocurrency endpoints
- GET, POST, PUT, DELETE operations
- Public and protected routes
- Request/response examples

#### `SETUP_INSTRUCTIONS.md` 📖 [IN BACKEND]
**Purpose**: Comprehensive setup guide  
**Size**: ~400 lines  
**Contents**:
- Prerequisites and system requirements
- Step-by-step installation guide
- Environment variable configuration
- Feature descriptions and usage
- Database setup and initialization
- API endpoint reference table
- Testing instructions with examples
- Troubleshooting guide
- Common issues and solutions

#### `QUICKSTART.md` ⚡ [IN BACKEND]
**Purpose**: Fast-track setup guide  
**Size**: ~150 lines  
**Contents**:
- 5-minute quick start instructions
- Feature checklist with status indicators
- Project structure overview
- Quick testing walkthrough
- Command reference
- Next steps for deployment

#### `IMPLEMENTATION_SUMMARY.md` 📋 [IN ROOT]
**Purpose**: Detailed implementation documentation  
**Size**: ~600 lines  
**Sections**:
- Complete file structure and changes
- Architecture overview
- Backend API design
- Frontend component structure
- Authentication flow explanation
- Database schema details
- Security implementation details
- Testing checklist
- Deployment guidelines

---

## 🔗 File Dependencies

### Backend Dependencies
```
server.js
├── config/db.js (MongoDB connection)
├── routes/auth.js (Auth routes)
│   └── controllers/authController.js
│       ├── models/User.js
│       └── middleware/auth.js
├── routes/crypto.js (Crypto routes)
│   └── controllers/cryptoController.js
│       └── models/Cryptocurrency.js
└── middleware/auth.js (JWT verification)
```

### Frontend Dependencies
```
App.jsx (Main app)
├── pages/Home.jsx
├── pages/SignIn.jsx (uses AuthContext + api.js)
├── pages/SignUp.jsx (uses AuthContext + api.js)
├── pages/Profile.jsx (uses AuthContext, wrapped in ProtectedRoute)
├── pages/Explore.jsx (uses api.js)
├── context/AuthContext.jsx
│   └── services/api.js
├── components/common/ProtectedRoute.jsx
│   └── context/AuthContext.jsx
└── components/layout/Navbar.jsx
    └── context/AuthContext.jsx
```

---

## 📊 Code Statistics

| Category | Files | Lines of Code | Purpose |
|----------|-------|---------------|---------|
| Backend Server | 1 | ~100 | Express app setup |
| Backend Config | 1 | ~25 | Database connection |
| Backend Models | 2 | ~100 | Database schemas |
| Backend Controllers | 2 | ~350 | Business logic |
| Backend Routes | 2 | ~50 | Endpoint routing |
| Backend Middleware | 1 | ~25 | JWT verification |
| Backend Package | 1 | ~30 | Dependencies |
| Frontend Services | 1 | ~160 | API abstraction |
| Frontend Context | 1 | ~150 | Auth state |
| Frontend Routes | 1 | ~35 | Route protection |
| Frontend Pages | 4 | ~620 | Page components |
| Documentation | 4 | ~2,000 | Guides and references |
| **TOTAL** | **24** | **~3,640** | Complete app |

---

## 🎯 Key Features by File

### Authentication System
- **Files**: User.js, authController.js, auth.js (route), auth.js (middleware), AuthContext.jsx
- **Features**: Register, Login, Profile, Logout, JWT tokens, Password hashing

### Cryptocurrency Management
- **Files**: Cryptocurrency.js, cryptoController.js, crypto.js (route), api.js
- **Features**: CRUD operations, Gainers filter, New listings filter, Search & sort

### Route Protection
- **Files**: ProtectedRoute.jsx, auth.js (middleware)
- **Features**: Automatic redirects, Loading states, Token verification

### API Integration
- **Files**: api.js, all page components
- **Features**: Centralized API layer, Error handling, Loading states

---

## ✅ Files Created Summary

**Total New Files**: 13  
**Total Updated Files**: 8  
**Total Documentation Files**: 4

### New Backend Files (11)
✅ server.js  
✅ package.json  
✅ .env  
✅ config/db.js  
✅ models/User.js  
✅ models/Cryptocurrency.js  
✅ controllers/authController.js  
✅ controllers/cryptoController.js  
✅ routes/auth.js  
✅ routes/crypto.js  
✅ middleware/auth.js  

### New Frontend Files (3)
✅ src/services/api.js  
✅ src/components/common/ProtectedRoute.jsx  
✅ src/pages/Profile.jsx  

### Updated Frontend Files (8)
✅ src/context/AuthContext.jsx  
✅ src/pages/SignIn.jsx  
✅ src/pages/SignUp.jsx  
✅ src/pages/Explore.jsx  
✅ src/App.jsx  

### Documentation Files (4)
✅ INSTALLATION_CHECKLIST.md  
✅ API_DOCUMENTATION.md  
✅ IMPLEMENTATION_SUMMARY.md  
✅ SETUP_INSTRUCTIONS.md (in backend)  
✅ QUICKSTART.md (in backend)  

---

## 🚀 Getting Started

1. **Read**: Start with [QUICKSTART.md](./backend/QUICKSTART.md) for a 5-minute setup
2. **Install**: Follow [SETUP_INSTRUCTIONS.md](./backend/SETUP_INSTRUCTIONS.md) for detailed steps
3. **Verify**: Use [INSTALLATION_CHECKLIST.md](./INSTALLATION_CHECKLIST.md) to verify everything
4. **Reference**: Check [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for endpoint details
5. **Understand**: Read [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) for architecture

---

**Last Updated**: 2024-01-15  
**Version**: 1.0.0  
**Status**: Ready for Development & Testing
