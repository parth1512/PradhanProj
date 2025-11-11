# Saheli Backend

Node.js backend for the Saheli women safety app.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/saheli
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Twilio Credentials (Optional)
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

**Note:** Port 5001 is used by default to avoid conflicts with macOS AirPlay Receiver (which uses port 5000). You can change this to any available port.

3. Make sure MongoDB is running:
```bash
mongod
```

Or use MongoDB Atlas and update the `MONGODB_URI` in `.env`.

4. Start the server:
```bash
npm run dev
```

The server will run on `http://localhost:5001`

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

## Twilio Setup

1. Sign up at https://www.twilio.com
2. Get your Account SID and Auth Token
3. Purchase a phone number
4. Add credentials to `.env` file

Without Twilio, the app will still work but won't send SMS or make calls.

