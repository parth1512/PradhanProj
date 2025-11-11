# MongoDB Setup Guide

## Current Status
MongoDB is not currently installed or running on your system.

## Option 1: Install MongoDB Locally (Recommended for Development)

### Using Homebrew (macOS):
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community
```

### Verify MongoDB is running:
```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Or check the port
lsof -ti:27017
```

## Option 2: Use MongoDB Atlas (Cloud - Free Tier Available)

1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up for a free account
3. Create a free cluster
4. Get your connection string
5. Update `backend/.env`:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/saheli?retryWrites=true&w=majority
```

## Option 3: Use Docker (If you have Docker installed)

```bash
# Run MongoDB in Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Verify it's running
docker ps | grep mongo
```

## After MongoDB is Running

1. Restart the backend server:
```bash
cd backend
npm run dev
```

2. You should see: `MongoDB connected` in the console

## Verify Backend is Working

Test the API:
```bash
# Register a user
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","phone":"1234567890","password":"test123"}'
```

If successful, you'll get a token and user data back.

