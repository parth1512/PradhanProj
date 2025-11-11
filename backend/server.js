const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/contacts', require('./routes/contacts'));
app.use('/api/sos', require('./routes/sos'));

// Database connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/saheli';

// Hide password in logs for security
const logURI = mongoURI.replace(/:([^:@]+)@/, ':****@');
console.log(`🔗 Connecting to MongoDB: ${logURI}`);

mongoose.connect(mongoURI, {
  serverSelectionTimeoutMS: 10000, // Timeout after 10 seconds
  socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
})
.then(() => {
  console.log('✅ MongoDB connected successfully');
  console.log(`📊 Database: ${mongoose.connection.db.databaseName}`);
})
.catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  if (err.name === 'MongoServerSelectionError') {
    console.error('   ⚠️  Cannot reach MongoDB server. Possible issues:');
    console.error('   1. Check your internet connection');
    console.error('   2. Verify MongoDB Atlas IP whitelist (add 0.0.0.0/0 for all IPs)');
    console.error('   3. Check if the connection string is correct');
    console.error('   4. Verify database user credentials');
  } else if (err.name === 'MongoAuthenticationError') {
    console.error('   ⚠️  Authentication failed. Check username and password.');
  }
  console.error('   Connection string (hidden password):', logURI);
  // Don't exit on connection error - let the server start and retry
  console.error('   ⚠️  Server will continue but database operations will fail until connection is established');
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

