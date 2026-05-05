# MongoDB Setup Guide

MongoDB is required for the Coinbase Clone backend. Choose one of the following options:

## Option 1: MongoDB Atlas (Cloud) - RECOMMENDED for Quick Testing
**Requires:** Free account on MongoDB Atlas  
**Setup Time:** 5 minutes  
**Best for:** Development and testing without local installation

### Steps:
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for free account
3. Create a new project
4. Create a cluster (free tier available)
5. Create a database user with username and password
6. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/coinbase-clone?retryWrites=true&w=majority`)
7. Update your `.env` file:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/coinbase-clone?retryWrites=true&w=majority
```

---

## Option 2: Local MongoDB Installation (macOS with Homebrew)

Unfortunately, you don't have Homebrew installed. To install MongoDB locally:

### Install Homebrew first:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Then install MongoDB:
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```

### Verify installation:
```bash
mongosh
```

Your `.env` can stay as:
```
MONGODB_URI=mongodb://localhost:27017/coinbase-clone
```

---

## Option 3: Docker (If you have Docker installed)

Create a `docker-compose.yml` in the backend directory:

```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:7.0
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password123
    volumes:
      - mongodb_data:/data/db

volumes:
  mongodb_data:
```

Then run:
```bash
docker-compose up -d
```

Your `.env`:
```
MONGODB_URI=mongodb://admin:password123@localhost:27017/coinbase-clone
```

---

## Current Status

Your system currently:
- ❌ No local MongoDB installation detected
- ❌ No Homebrew package manager detected
- ❌ No Docker installation detected

## Recommended Actions

1. **For immediate testing:** Use MongoDB Atlas (Option 1) - fastest setup
2. **For long-term development:** Install Homebrew then MongoDB (Option 2)
3. **For containerized setup:** Install Docker then use docker-compose (Option 3)

---

## After MongoDB is Running

Once MongoDB is set up and running, start the backend:

```bash
cd backend
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected: <your-connection-string>
```

If you see this, everything is working!
