# 📊 Opening MongoDB Database

## Database Status

✅ **MongoDB is running**
✅ **Database: `saheli`**
✅ **Collections: `users`, `contacts`**

## Current Data

### Users (2 users):
1. **Arnav Jain**
   - Email: arnav.jain6505@gmail.com
   - Phone: 08103253791
   - Created: 2025-11-11

2. **Test User**
   - Email: test@example.com
   - Phone: 1234567890
   - Created: 2025-11-11

### Contacts (1 contact):
1. **Pradhan**
   - Phone: +91 8650600529
   - Relationship: Banda
   - Primary: Yes
   - User: Arnav Jain
   - Created: 2025-11-11

## Ways to Open Database

### 1. MongoDB Shell (Command Line)

Open interactive MongoDB shell:
```bash
mongosh saheli
```

Once connected, you can run commands:
```javascript
// Show all collections
show collections

// View all users
db.users.find().pretty()

// View all contacts
db.contacts.find().pretty()

// Count documents
db.users.countDocuments()
db.contacts.countDocuments()

// Find specific user
db.users.findOne({ email: 'arnav.jain6505@gmail.com' })

// Find contacts for a user
db.contacts.find({ userId: ObjectId('6913948bf48b92ca6a64c327') }).pretty()

// Exit
exit
```

### 2. MongoDB Compass (GUI Tool)

**Install MongoDB Compass:**
```bash
brew install --cask mongodb-compass
```

**Or download from:**
https://www.mongodb.com/try/download/compass

**Connection String:**
```
mongodb://localhost:27017/saheli
```

**Steps:**
1. Open MongoDB Compass
2. Connect to: `mongodb://localhost:27017`
3. Select database: `saheli`
4. Browse collections and documents

### 3. Quick Database Commands

**View all users:**
```bash
mongosh saheli --eval "db.users.find().pretty()"
```

**View all contacts:**
```bash
mongosh saheli --eval "db.contacts.find().pretty()"
```

**Count documents:**
```bash
mongosh saheli --eval "db.users.countDocuments()"
mongosh saheli --eval "db.contacts.countDocuments()"
```

**Delete all users (⚠️ CAUTION):**
```bash
mongosh saheli --eval "db.users.deleteMany({})"
```

**Delete all contacts (⚠️ CAUTION):**
```bash
mongosh saheli --eval "db.contacts.deleteMany({})"
```

## Database Structure

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  phone: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Contacts Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  name: String,
  phone: String,
  email: String (optional),
  relationship: String,
  isPrimary: Boolean,
  notificationMethods: {
    sms: Boolean,
    email: Boolean,
    whatsapp: Boolean,
    call: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

## Useful Queries

### Find user by email
```javascript
db.users.findOne({ email: 'arnav.jain6505@gmail.com' })
```

### Find all contacts for a user
```javascript
db.contacts.find({ userId: ObjectId('6913948bf48b92ca6a64c327') })
```

### Find primary contacts
```javascript
db.contacts.find({ isPrimary: true })
```

### Update contact phone number
```javascript
db.contacts.updateOne(
  { _id: ObjectId('691394aef48b92ca6a64c32f') },
  { $set: { phone: '+918650600529' } }
)
```

### Add notification methods to contact
```javascript
db.contacts.updateOne(
  { _id: ObjectId('691394aef48b92ca6a64c32f') },
  { $set: { 
    notificationMethods: {
      sms: true,
      email: true,
      whatsapp: true,
      call: true
    }
  }}
)
```

## Connection Details

- **Host:** localhost
- **Port:** 27017
- **Database:** saheli
- **Connection String:** `mongodb://localhost:27017/saheli`

## Quick Access

To open the database interactively, run:
```bash
mongosh saheli
```

Then you can browse and query the data!

