# Add WhatsApp Number to .env

## ✅ Your Twilio Credentials Are Set!

You've already added:
- ✅ TWILIO_ACCOUNT_SID
- ✅ TWILIO_AUTH_TOKEN  
- ✅ TWILIO_PHONE_NUMBER

## 📱 Now Add WhatsApp Number

To enable WhatsApp messages with location, add this one more line to your `.env` file:

### Step 1: Get WhatsApp Number from Twilio

1. Go to **Twilio Console**: https://console.twilio.com
2. Navigate to **Messaging** > **Try it out** > **Send a WhatsApp message**
3. You'll see a **sandbox number** like: `whatsapp:+14155238886`
4. **Copy this number** (it already has the `whatsapp:` prefix)

### Step 2: Add to .env File

Open `/Users/parth/Desktop/Saheli/backend/.env` and add this line:

```env
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

**Replace `whatsapp:+14155238886` with your actual WhatsApp number from Twilio.**

### Step 3: Your Complete .env Should Look Like:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/saheli
JWT_SECRET=saheli-super-secret-jwt-key-change-this-in-production-2024

# Twilio Credentials
TWILIO_ACCOUNT_SID=AC9b5a48838075b3abd64bfe03ab9107c8
TWILIO_AUTH_TOKEN=598b1ea3be4a45ed2edbe8ba7b3b1b0e
TWILIO_PHONE_NUMBER=+12054356628
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

### Step 4: Restart Backend

```bash
cd backend
# Stop server (Ctrl+C)
npm run dev
```

### Step 5: Join WhatsApp Sandbox (Important!)

**Before you can receive WhatsApp messages:**

1. Open WhatsApp on your phone
2. Send a message to the Twilio sandbox number (the one you added to .env)
3. You'll receive a code like: `join <code>`
4. Reply with: `join <code>`
5. Once joined, you can receive WhatsApp messages

## ✅ What Happens Now

Once you add `TWILIO_WHATSAPP_NUMBER`:

- ✅ **WhatsApp messages will be sent automatically** when SOS is triggered
- ✅ **Location is included** in every WhatsApp message
- ✅ **Google Maps link** is clickable in WhatsApp
- ✅ **Coordinates** are clearly displayed
- ✅ **Multiple methods** work: SMS, WhatsApp, Email, Call

## 🧪 Test It

1. Add `TWILIO_WHATSAPP_NUMBER` to `.env`
2. Restart backend server
3. Join WhatsApp sandbox (send message to sandbox number)
4. Add a contact with your WhatsApp-enabled phone number
5. Click SOS button
6. Check your WhatsApp - you should receive a message with location!

## 📱 WhatsApp Message Format

You'll receive:

```
🚨 *SOS EMERGENCY ALERT* 🚨

*From:* Your Name
*Phone:* +1234567890
*Time:* 11/11/2024, 1:30:45 PM

📍 *EMERGENCY LOCATION:*
https://www.google.com/maps?q=37.7749,-122.4194

*Coordinates:*
• Latitude: 37.7749
• Longitude: -122.4194

⚠️ *PLEASE HELP IMMEDIATELY!*

_Sent from Saheli - Women Safety App_
```

The location link is **clickable** - tap it to open Google Maps!

---

**That's it!** Just add the WhatsApp number and restart the server. WhatsApp messages with location will work automatically!

