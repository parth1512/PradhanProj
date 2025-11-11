# Quick Start Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

## Step 1: Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/saheli
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

**Note:** Port 5001 is used to avoid conflicts with macOS AirPlay Receiver (which uses port 5000). You can change this to any available port.

Start MongoDB (if using local MongoDB):
```bash
mongod
```

Start the backend server:
```bash
npm run dev
```

## Step 2: Setup Frontend

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:
```env
REACT_APP_API_URL=http://localhost:5001/api
```

Start the frontend:
```bash
npm start
```

## Step 3: Use the App

1. Open your browser and go to `http://localhost:3000`
2. Register a new account
3. Add emergency contacts
4. Enable location services when prompted
5. Use the SOS button in emergencies

## Optional: Twilio Setup (for SMS/Calls)

1. Sign up at https://www.twilio.com
2. Get your Account SID and Auth Token from the dashboard
3. Purchase a phone number
4. Add to backend `.env`:
```env
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

Without Twilio, the app will still work but won't send SMS or make calls - it will only log the SOS alerts.

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod`
- Or use MongoDB Atlas and update `MONGODB_URI` in `.env`

### CORS Errors
- Make sure backend is running on port 5001 (or your configured port)
- Check that `REACT_APP_API_URL` in frontend `.env` matches backend URL

### Location Not Working
- Make sure you're using HTTPS (required for geolocation in production)
- For development, localhost is allowed
- Check browser permissions for location access

### SOS Not Sending
- Check that you have at least one emergency contact added
- Verify location services are enabled
- Check browser console for errors
- If using Twilio, verify credentials are correct

