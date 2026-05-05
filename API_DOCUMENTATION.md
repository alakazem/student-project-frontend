# API Documentation - Coinbase Clone

Complete API reference for the backend server running on `http://localhost:5000`

## Base URL
- **Local Development**: `http://localhost:5000/api`
- **Production**: Replace with your production domain

## Authentication

### Overview
- Uses JWT (JSON Web Token) authentication
- Tokens are stored in HTTP-only cookies automatically
- Include credentials in requests: `credentials: 'include'`
- Token expires in 7 days (configurable via JWT_EXPIRE env var)

### Token Format
```
Header: Authorization: Bearer <token>
OR
Cookie: token=<token> (set automatically)
```

---

## Authentication Endpoints

### 1. Register User
Create a new user account.

**Endpoint**: `POST /auth/register`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Error Response (400)**:
```json
{
  "success": false,
  "message": "User already exists"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Validation Rules**:
- Name: Required, minimum 2 characters
- Email: Required, valid email format, unique in database
- Password: Required, minimum 6 characters, hashed with bcryptjs (10 salt rounds)

---

### 2. Login User
Authenticate and get JWT token.

**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Error Response (401)**:
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Notes**:
- Returns JWT token in response AND sets HTTP-only cookie
- Token automatically sent in subsequent requests if credentials included
- Password compared using bcryptjs.compare()

---

### 3. Get Current User Profile
Retrieve logged-in user's information. **PROTECTED**

**Endpoint**: `GET /auth/profile`

**Headers Required**:
```
Authorization: Bearer <token>
OR use credentials: 'include' to auto-send cookie
```

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Profile fetched successfully",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Error Response (401)**:
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

**cURL Example**:
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -b cookies.txt
```

**JavaScript/Fetch Example**:
```javascript
const response = await fetch('http://localhost:5000/api/auth/profile', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  credentials: 'include'  // Auto-send cookie
});
const data = await response.json();
```

---

### 4. Logout User
End user session and clear authentication. **PROTECTED**

**Endpoint**: `POST /auth/logout`

**Headers Required**:
```
Authorization: Bearer <token>
```

**Request Body**: None (empty)

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/auth/logout \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**JavaScript/Fetch Example**:
```javascript
const response = await fetch('http://localhost:5000/api/auth/logout', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`
  },
  credentials: 'include'
});
```

---

## Cryptocurrency Endpoints

### 1. Get All Cryptocurrencies
Fetch all cryptocurrencies in the database. **PUBLIC**

**Endpoint**: `GET /crypto`

**Query Parameters**:
- `limit` (optional): Maximum number of results (default: 50)
- `skip` (optional): Number of results to skip for pagination (default: 0)

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Cryptocurrencies fetched successfully",
  "data": [
    {
      "_id": "607f1f77bcf86cd799439011",
      "name": "Bitcoin",
      "symbol": "BTC",
      "price": 45231.50,
      "image": "https://example.com/btc.png",
      "change24h": 2.5,
      "createdAt": "2024-01-10T08:00:00Z"
    },
    {
      "_id": "607f1f77bcf86cd799439012",
      "name": "Ethereum",
      "symbol": "ETH",
      "price": 2500.75,
      "image": "https://example.com/eth.png",
      "change24h": -1.2,
      "createdAt": "2024-01-10T09:00:00Z"
    }
  ]
}
```

**cURL Example**:
```bash
# Get all cryptos
curl http://localhost:5000/api/crypto

# Get with limit
curl http://localhost:5000/api/crypto?limit=10

# Get with pagination
curl http://localhost:5000/api/crypto?skip=10&limit=5
```

**JavaScript/Fetch Example**:
```javascript
const response = await fetch('http://localhost:5000/api/crypto?limit=10', {
  method: 'GET',
  headers: { 'Content-Type': 'application/json' }
});
const data = await response.json();
```

---

### 2. Get Top Gainers
Fetch cryptocurrencies with highest 24-hour gains. **PUBLIC**

**Endpoint**: `GET /crypto/gainers`

**Query Parameters**:
- `limit` (optional): Number of top gainers to return (default: 10)

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Top gainers fetched successfully",
  "data": [
    {
      "_id": "607f1f77bcf86cd799439015",
      "name": "Solana",
      "symbol": "SOL",
      "price": 98.50,
      "image": "https://example.com/sol.png",
      "change24h": 15.3,
      "createdAt": "2024-01-08T10:00:00Z"
    },
    {
      "_id": "607f1f77bcf86cd799439016",
      "name": "Polkadot",
      "symbol": "DOT",
      "price": 7.25,
      "image": "https://example.com/dot.png",
      "change24h": 8.7,
      "createdAt": "2024-01-09T11:00:00Z"
    }
  ]
}
```

**cURL Example**:
```bash
curl http://localhost:5000/api/crypto/gainers?limit=5
```

**Notes**:
- Sorted by `change24h` in descending order
- Uses database index on change24h for performance
- If limit not specified, returns top 10

---

### 3. Get New Listings
Fetch the newest cryptocurrencies. **PUBLIC**

**Endpoint**: `GET /crypto/new`

**Query Parameters**:
- `limit` (optional): Number of new listings to return (default: 10)

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "New listings fetched successfully",
  "data": [
    {
      "_id": "607f1f77bcf86cd799439020",
      "name": "New Token",
      "symbol": "NEWT",
      "price": 0.0050,
      "image": "https://example.com/newt.png",
      "change24h": 0.0,
      "createdAt": "2024-01-15T14:30:00Z"
    }
  ]
}
```

**cURL Example**:
```bash
curl http://localhost:5000/api/crypto/new?limit=5
```

**Notes**:
- Sorted by `createdAt` in descending order
- Uses database index on createdAt for performance

---

### 4. Get Cryptocurrency by ID
Fetch a single cryptocurrency by its ID. **PUBLIC**

**Endpoint**: `GET /crypto/:id`

**URL Parameters**:
- `id`: MongoDB ObjectID of the cryptocurrency

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Cryptocurrency fetched successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439011",
    "name": "Bitcoin",
    "symbol": "BTC",
    "price": 45231.50,
    "image": "https://example.com/btc.png",
    "change24h": 2.5,
    "createdAt": "2024-01-10T08:00:00Z"
  }
}
```

**Error Response (404)**:
```json
{
  "success": false,
  "message": "Cryptocurrency not found"
}
```

**cURL Example**:
```bash
curl http://localhost:5000/api/crypto/607f1f77bcf86cd799439011
```

---

### 5. Create Cryptocurrency
Add a new cryptocurrency to the database. **PROTECTED**

**Endpoint**: `POST /crypto`

**Headers Required**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**:
```json
{
  "name": "Ripple",
  "symbol": "XRP",
  "price": 2.50,
  "image": "https://example.com/xrp.png",
  "change24h": 5.2
}
```

**Response (201 Created)**:
```json
{
  "success": true,
  "message": "Cryptocurrency created successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439025",
    "name": "Ripple",
    "symbol": "XRP",
    "price": 2.50,
    "image": "https://example.com/xrp.png",
    "change24h": 5.2,
    "createdAt": "2024-01-15T15:45:00Z"
  }
}
```

**Error Response (400)**:
```json
{
  "success": false,
  "message": "Please provide all required fields"
}
```

**Error Response (401)**:
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/crypto \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "Ripple",
    "symbol": "XRP",
    "price": 2.50,
    "image": "https://example.com/xrp.png",
    "change24h": 5.2
  }'
```

**Validation Rules**:
- `name`: Required, string
- `symbol`: Required, unique, uppercase (e.g., BTC, ETH)
- `price`: Required, number (positive)
- `image`: Required, valid URL string
- `change24h`: Required, number (can be positive or negative)

---

### 6. Update Cryptocurrency
Modify an existing cryptocurrency. **PROTECTED**

**Endpoint**: `PUT /crypto/:id`

**Headers Required**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**URL Parameters**:
- `id`: MongoDB ObjectID of the cryptocurrency

**Request Body** (all fields optional):
```json
{
  "price": 2.75,
  "change24h": 6.1
}
```

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Cryptocurrency updated successfully",
  "data": {
    "_id": "607f1f77bcf86cd799439025",
    "name": "Ripple",
    "symbol": "XRP",
    "price": 2.75,
    "image": "https://example.com/xrp.png",
    "change24h": 6.1,
    "createdAt": "2024-01-15T15:45:00Z"
  }
}
```

**cURL Example**:
```bash
curl -X PUT http://localhost:5000/api/crypto/607f1f77bcf86cd799439025 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "price": 2.75,
    "change24h": 6.1
  }'
```

**Notes**:
- Partial updates allowed (can update just price or change24h)
- Cannot change symbol (unique constraint)
- Cannot change _id (MongoDB manages this)

---

### 7. Delete Cryptocurrency
Remove a cryptocurrency from the database. **PROTECTED**

**Endpoint**: `DELETE /crypto/:id`

**Headers Required**:
```
Authorization: Bearer <token>
```

**URL Parameters**:
- `id`: MongoDB ObjectID of the cryptocurrency

**Response (200 OK)**:
```json
{
  "success": true,
  "message": "Cryptocurrency deleted successfully"
}
```

**Error Response (404)**:
```json
{
  "success": false,
  "message": "Cryptocurrency not found"
}
```

**cURL Example**:
```bash
curl -X DELETE http://localhost:5000/api/crypto/607f1f77bcf86cd799439025 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Error Responses

All endpoints follow consistent error response format:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error details"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Server error occurred"
}
```

---

## Rate Limiting & Performance

**Current Configuration**:
- No rate limiting implemented (add `express-rate-limit` for production)
- MongoDB indexes on:
  - `symbol` (unique)
  - `change24h` (for gainers query)
  - `createdAt` (for new listings query)

**Recommended Production Settings**:
- Implement rate limiting (100 requests per 15 minutes per IP)
- Add pagination to all list endpoints
- Cache frequently requested data (gainers, new listings)
- Monitor query performance for large datasets

---

## Testing with Postman

### Import Collection
1. Open Postman
2. Click "Import"
3. Select "Raw text" tab
4. Paste the collection JSON below:

```json
{
  "info": {
    "name": "Coinbase Clone API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/auth/register",
            "body": {
              "raw": "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"password123\"}"
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/auth/login",
            "body": {
              "raw": "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
            }
          }
        },
        {
          "name": "Get Profile",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/auth/profile",
            "header": {
              "key": "Authorization",
              "value": "Bearer {{token}}"
            }
          }
        }
      ]
    },
    {
      "name": "Crypto",
      "item": [
        {
          "name": "Get All",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/crypto"
          }
        },
        {
          "name": "Get Gainers",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/crypto/gainers"
          }
        },
        {
          "name": "Get New",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/crypto/new"
          }
        }
      ]
    }
  ],
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000/api",
      "type": "string"
    },
    {
      "key": "token",
      "value": "",
      "type": "string"
    }
  ]
}
```

5. Set the `baseUrl` variable to your backend URL
6. After login, copy the token and paste into `token` variable

---

## Key API Features

✅ **JWT Authentication** - Secure token-based auth with HTTP-only cookies
✅ **Password Hashing** - bcryptjs with 10 salt rounds
✅ **Route Protection** - Auth middleware protects POST/PUT/DELETE operations
✅ **Database Indexing** - Optimized queries for gainers and new listings
✅ **Error Handling** - Consistent error response format
✅ **CORS Enabled** - Frontend can call from different origin
✅ **Input Validation** - Required fields validated on all endpoints
✅ **Unique Constraints** - Email and symbol enforce uniqueness

---

## Troubleshooting

### Common Issues

**"Cannot GET /api/crypto"**
- Check: Backend server is running
- Check: URL includes `/api` prefix

**"Not authorized to access this route"**
- Check: Token is valid and not expired
- Check: Authorization header format: `Bearer <token>`
- Check: Credentials included in fetch request

**"User already exists"**
- Check: Email is unique
- Use different email for new user

**"Cryptocurrency not found"**
- Check: ID is valid MongoDB ObjectID
- Check: Cryptocurrency exists in database

**"Connection refused" or "MongoDB Connected failed"**
- Check: MongoDB is running
- Check: MONGODB_URI in .env is correct
- Run: mongosh to test MongoDB connection

---

## Next Steps

1. **Test all endpoints** using the cURL examples above
2. **Set up Postman collection** for easier testing
3. **Add sample data** using POST /crypto endpoint
4. **Deploy backend** when ready for production
5. **Monitor API logs** for performance and errors

For more details, see [SETUP_INSTRUCTIONS.md](./backend/SETUP_INSTRUCTIONS.md)
