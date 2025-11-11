# WhatsApp Setup Guide

## ✅ WhatsApp Messages Now Include Location!

WhatsApp messages are now automatically sent with the device location when SOS is triggered.

## What's Included in WhatsApp Messages

Each WhatsApp alert includes:
- 🚨 **Emergency alert notification**
- 👤 **User name and phone number**
- ⏰ **Timestamp**
- 📍 **Google Maps link** (clickable location)
- 📊 **Coordinates** (latitude and longitude)
- ⚠️ **Emergency message**

## WhatsApp Message Format

```
🚨 *SOS EMERGENCY ALERT* 🚨

*From:* John Doe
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

## Setup Requirements

### 1. Twilio Account
- ✅ Account SID
- ✅ Auth Token
- ✅ Phone Number

### 2. WhatsApp Number (Required for WhatsApp)

Add to `backend/.env`:

```env
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

**How to get WhatsApp number:**
1. Go to Twilio Console
2. Navigate to **Messaging** > **Try it out** > **Send a WhatsApp message**
3. You'll see a sandbox number like: `whatsapp:+14155238886`
4. Copy this number (it already has the `whatsapp:` prefix)
5. Add it to your `.env` file

### 3. Join Twilio WhatsApp Sandbox

**Important**: Before WhatsApp messages can be received:

1. Send a WhatsApp message to the Twilio sandbox number
2. You'll receive a code like: `join <code>`
3. Reply with: `join <code>`
4. Once joined, you can receive WhatsApp messages from the app

## Configuration

### Enable WhatsApp for Contacts

WhatsApp is **enabled by default** for all contacts if:
- ✅ Twilio is configured
- ✅ TWILIO_WHATSAPP_NUMBER is set in `.env`
- ✅ Contact has a phone number

### Disable WhatsApp for Specific Contacts

If you want to disable WhatsApp for a specific contact, you can update the contact's `notificationMethods`:

```javascript
{
  sms: true,
  email: true,
  whatsapp: false, // Disable WhatsApp for this contact
  call: true
}
```

## Complete .env Example

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/saheli
JWT_SECRET=your-secret-key

# Twilio Credentials
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=abc123def456ghi789jkl012mno345pqr678
TWILIO_PHONE_NUMBER=+15551234567
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

## Testing WhatsApp

### Step 1: Configure WhatsApp Number

Add `TWILIO_WHATSAPP_NUMBER` to your `.env` file.

### Step 2: Join WhatsApp Sandbox

1. Open WhatsApp on your phone
2. Send a message to the Twilio sandbox number (from `.env`)
3. You'll receive a code
4. Reply with the code to join

### Step 3: Test SOS

1. Add a contact with your WhatsApp-enabled phone number
2. Click the SOS button
3. Check your WhatsApp - you should receive a message with:
   - Emergency alert
   - Location link (clickable)
   - Coordinates
   - User information

### Step 4: Verify Location

1. Click the Google Maps link in the WhatsApp message
2. It should open Google Maps with the exact location
3. Verify the coordinates match the device location

## Troubleshooting

### WhatsApp messages not sending

**Check 1: WhatsApp Number configured?**
```bash
# Check .env file has:
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

**Check 2: Joined sandbox?**
- Send a message to the sandbox number
- Join the sandbox using the code received

**Check 3: Phone number format?**
- Contact phone number must include country code
- Format: `+1234567890` (with `+`)

**Check 4: Console logs**
- Check backend console for WhatsApp errors
- Look for: `✅ WhatsApp message sent successfully`
- Or: `❌ WhatsApp failed: [error]`

### Location link not working

- **Verify mapsLink format**: Should be `https://www.google.com/maps?q=lat,lng`
- **Check coordinates**: Latitude and longitude should be valid numbers
- **Test link**: Copy the link from console and test in browser

### WhatsApp message format issues

- Messages use WhatsApp markdown (*bold*, _italic_)
- Location link is clickable in WhatsApp
- Coordinates are clearly formatted
- All information is included in the message

## Console Logs

When WhatsApp is sent, you'll see:

```
📱 Sending WhatsApp to: whatsapp:+1234567890
📱 From: whatsapp:+14155238886
✅ WhatsApp message sent successfully. SID: SM1234567890abcdef
✅ WhatsApp message sent to John Doe with location: https://www.google.com/maps?q=37.7749,-122.4194
```

## Features

✅ **Automatic WhatsApp sending** - Enabled by default if configured
✅ **Location included** - Google Maps link in every message
✅ **Clickable link** - Recipients can click to open location
✅ **Formatted message** - Easy to read with markdown
✅ **Multiple methods** - WhatsApp, SMS, Email, Call all sent
✅ **Fallback system** - If one method fails, others still work

## Next Steps

1. ✅ Add `TWILIO_WHATSAPP_NUMBER` to `.env`
2. ✅ Restart backend server
3. ✅ Join Twilio WhatsApp sandbox
4. ✅ Add contact with WhatsApp-enabled phone
5. ✅ Test SOS button
6. ✅ Verify WhatsApp message received with location

---

**Remember**: WhatsApp messages automatically include the device location with a clickable Google Maps link!

