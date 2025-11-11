# Saheli - Women Safety App

A web application focused on women's safety that allows users to add emergency contacts and send SOS alerts with live location tracking.

## Features

- 🔐 User authentication (Register/Login)
- 📱 Mobile-first responsive design
- 📍 Live location tracking
- 🚨 SOS button to send emergency alerts
- 📞 SMS and call notifications to emergency contacts (via Twilio)
- 👥 Emergency contacts management (Add, Edit, Delete)
- 💾 MongoDB database for data persistence
- 🔒 Secure JWT-based authentication

## Tech Stack

### Frontend
- React.js
- React Router
- Axios
- CSS3 (Mobile-first design)

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- Twilio (SMS & Calls)
- bcryptjs (Password hashing)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Twilio account (optional, for SMS/call features)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/saheli
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Twilio Credentials (Optional)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

4. Start MongoDB (if using local MongoDB):
```bash
mongod
```

5. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5001`

**Note:** Port 5000 is often used by macOS AirPlay Receiver. If you prefer to use port 5000, you can disable AirPlay Receiver in System Settings > General > AirDrop & Handoff.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```env
REACT_APP_API_URL=http://localhost:5001/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Add Emergency Contacts**: Add trusted contacts with their phone numbers
3. **Enable Location Services**: Allow the app to access your location (required for SOS)
4. **Send SOS Alert**: Tap the SOS button in emergency situations to send your location to all emergency contacts

## Twilio Setup (Optional)

To enable SMS and call notifications:

1. Sign up for a Twilio account at https://www.twilio.com
2. Get your Account SID and Auth Token from the Twilio Console
3. Purchase a phone number from Twilio
4. Add the credentials to your backend `.env` file

Without Twilio credentials, the app will still work but won't send SMS or make calls. The SOS endpoint will return test data.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Contacts
- `GET /api/contacts` - Get all emergency contacts (protected)
- `POST /api/contacts` - Add a new contact (protected)
- `PUT /api/contacts/:id` - Update a contact (protected)
- `DELETE /api/contacts/:id` - Delete a contact (protected)

### SOS
- `POST /api/sos` - Send SOS alert with location (protected)
- `POST /api/sos/test` - Test SOS endpoint (protected)

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- Protected API routes
- Input validation
- Secure environment variables

## Mobile Optimization

The app is designed with a mobile-first approach:
- Responsive design for all screen sizes
- Touch-friendly buttons and interactions
- Optimized for phone browsers
- Large, accessible SOS button
- Easy-to-use contact management

## License

ISC

## Contributing

Feel free to submit issues and enhancement requests!

