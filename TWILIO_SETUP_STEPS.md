# Twilio Setup - Step by Step

## 📋 What You Need from Twilio

You need **4 pieces of information** from your Twilio account:

### 1. Account SID
- **Where**: Twilio Console Dashboard (main page)
- **Format**: Starts with `AC` followed by 32 characters
- **Example**: `AC1234567890abcdef1234567890abcdef`
- **How to get**: Log into Twilio Console, it's on the dashboard

### 2. Auth Token
- **Where**: Twilio Console Dashboard (click "Show" to reveal)
- **Format**: Long secret string
- **Example**: `abc123def456ghi789jkl012mno345pqr678`
- **How to get**: Click "Show" next to Auth Token on dashboard
- **⚠️ Important**: Keep this SECRET - it's like a password!

### 3. Phone Number
- **Where**: Phone Numbers > Manage > Active numbers
- **Format**: Must include country code with `+`
- **Example**: `+15551234567` (US) or `+919876543210` (India)
- **How to get**: 
  1. Go to Phone Numbers > Manage > Active numbers
  2. If you don't have one, click "Buy a number"
  3. Copy the number exactly (must have `+` and country code)

### 4. WhatsApp Number (Optional)
- **Where**: Phone Numbers or Messaging > Try it out
- **Format**: `whatsapp:+14155238886`
- **Example**: `whatsapp:+14155238886`
- **How to get**: 
  1. Go to Messaging > Try it out > Send a WhatsApp message
  2. Or check Phone Numbers for one with WhatsApp capability
  3. Format must be: `whatsapp:+number`

---

## 📝 Where to Add Them

### File Location:
```
/Users/parth/Desktop/Saheli/backend/.env
```

### What to Add:

Open the `.env` file and find these lines (they might be commented out with `#`):

```env
# Twilio Credentials (Optional - for SMS and calls)
# TWILIO_ACCOUNT_SID=your_twilio_account_sid
# TWILIO_AUTH_TOKEN=your_twilio_auth_token
# TWILIO_PHONE_NUMBER=your_twilio_phone_number
```

**Replace with your actual values** (remove the `#` and add your values):

```env
# Twilio Credentials
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=abc123def456ghi789jkl012mno345pqr678
TWILIO_PHONE_NUMBER=+15551234567
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

---

## 🔍 How to Get Each Value

### Step 1: Get Account SID and Auth Token

1. Go to https://console.twilio.com
2. Log in to your account
3. On the dashboard, you'll see:
   - **Account SID**: `AC...` (copy this)
   - **Auth Token**: Click "Show" to reveal (copy this)

### Step 2: Get Phone Number

1. In Twilio Console, click **Phone Numbers** in the sidebar
2. Click **Manage** > **Active numbers**
3. If you see a number, copy it (make sure it has `+` and country code)
4. If you don't have a number:
   - Click **Buy a number**
   - Select your country
   - Select capabilities: **SMS** and **Voice**
   - Click **Buy**
   - Copy the number

### Step 3: Get WhatsApp Number (Optional)

1. In Twilio Console, go to **Messaging** > **Try it out** > **Send a WhatsApp message**
2. You'll see a sandbox number like: `whatsapp:+14155238886`
3. Copy this number (it already has the `whatsapp:` prefix)
4. Or go to **Phone Numbers** and look for one with WhatsApp capability

---

## ✏️ Edit .env File

### Method 1: Using Terminal

```bash
cd /Users/parth/Desktop/Saheli/backend
nano .env
```

Then:
1. Find the Twilio section
2. Remove `#` from the beginning of each line
3. Replace the placeholder values with your actual values
4. Save: `Ctrl+O`, then `Enter`, then `Ctrl+X`

### Method 2: Using Code Editor

1. Open the file: `/Users/parth/Desktop/Saheli/backend/.env`
2. Find the Twilio credentials section
3. Uncomment the lines (remove `#`)
4. Replace placeholder values with your actual values
5. Save the file

### Example .env File:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/saheli
JWT_SECRET=saheli-super-secret-jwt-key-change-this-in-production-2024

# Email Configuration (Optional)
# GMAIL_USER=your-email@gmail.com
# GMAIL_APP_PASSWORD=your-app-password
# EMAIL_FROM=your-email@gmail.com

# Twilio Credentials
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=abc123def456ghi789jkl012mno345pqr678
TWILIO_PHONE_NUMBER=+15551234567
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

---

## ✅ Verify Setup

### 1. Restart Backend Server

```bash
cd /Users/parth/Desktop/Saheli/backend
# Stop current server (Ctrl+C if running)
npm run dev
```

### 2. Check Console Output

You should see:
```
✅ Email service initialized (if email configured)
```

No errors about Twilio means it's configured correctly!

### 3. Test the Setup

1. Add a contact with a phone number
2. Click the SOS button
3. Check console logs - should show:
   ```
   📱 SMS (Twilio): ✅ Configured
   💬 WhatsApp: ✅ Available (if WhatsApp number configured)
   ```
4. Check your phone - you should receive SMS and/or call
5. Check Twilio Console > Logs for delivery status

---

## 🐛 Troubleshooting

### "Twilio not configured" error
- ✅ Check that all values are in `.env` file
- ✅ Make sure there are no extra spaces
- ✅ Verify values are correct (no typos)
- ✅ Restart the backend server after adding credentials

### SMS not sending
- ✅ Verify phone number format: `+1234567890` (with country code)
- ✅ Check Twilio console for error messages
- ✅ Verify your Twilio account has credits
- ✅ Check that the phone number has SMS capability

### WhatsApp not working
- ✅ Verify WhatsApp number format: `whatsapp:+14155238886`
- ✅ Make sure you've joined the Twilio WhatsApp sandbox
- ✅ Send "join [your-code]" to the sandbox number first
- ✅ Check Twilio console for WhatsApp errors

### Calls not working
- ✅ Verify phone number has Voice capability
- ✅ Check Twilio console for call logs
- ✅ Verify your Twilio account has credits
- ✅ Make sure `TWILIO_PHONE_NUMBER` is set correctly

---

## 📞 Quick Reference

**File to edit**: `/Users/parth/Desktop/Saheli/backend/.env`

**Values needed**:
1. `TWILIO_ACCOUNT_SID` - From Twilio dashboard
2. `TWILIO_AUTH_TOKEN` - From Twilio dashboard (click Show)
3. `TWILIO_PHONE_NUMBER` - From Phone Numbers (must have +)
4. `TWILIO_WHATSAPP_NUMBER` - From Messaging/Phone Numbers (optional)

**After adding**: Restart backend server (`npm run dev`)

**Test**: Add contact → Click SOS → Check phone for SMS/call

---

## 🎯 Summary

1. ✅ Get 4 values from Twilio Console
2. ✅ Add them to `backend/.env` file
3. ✅ Restart backend server
4. ✅ Test with SOS button
5. ✅ Check console logs and your phone

**That's it!** Once configured, SMS and calls will work immediately.

