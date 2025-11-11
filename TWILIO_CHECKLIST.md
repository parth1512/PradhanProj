# Twilio Setup Checklist ✅

## Step 1: Get Credentials from Twilio Console

- [ ] **Account SID**: Go to https://console.twilio.com → Dashboard → Copy Account SID (starts with `AC`)
- [ ] **Auth Token**: Dashboard → Click "Show" next to Auth Token → Copy the token
- [ ] **Phone Number**: Phone Numbers → Manage → Active numbers → Copy number (must have `+` and country code)
- [ ] **WhatsApp Number** (Optional): Messaging → Try it out → Copy WhatsApp number (format: `whatsapp:+number`)

## Step 2: Add to .env File

**File location**: `/Users/parth/Desktop/Saheli/backend/.env`

- [ ] Open the `.env` file
- [ ] Find the Twilio section (or add it)
- [ ] Add these 4 lines with YOUR values:

```env
TWILIO_ACCOUNT_SID=YOUR_ACCOUNT_SID_HERE
TWILIO_AUTH_TOKEN=YOUR_AUTH_TOKEN_HERE
TWILIO_PHONE_NUMBER=YOUR_PHONE_NUMBER_HERE
TWILIO_WHATSAPP_NUMBER=whatsapp:YOUR_WHATSAPP_NUMBER_HERE
```

- [ ] Save the file

## Step 3: Restart Backend

- [ ] Stop the backend server (Ctrl+C if running)
- [ ] Restart: `cd backend && npm run dev`
- [ ] Check console for errors (should see no Twilio errors)

## Step 4: Test

- [ ] Add a contact with a phone number
- [ ] Click the SOS button
- [ ] Check console logs (should show "Twilio configured: Yes")
- [ ] Check your phone (should receive SMS/call)
- [ ] Check Twilio Console > Logs for delivery status

## ✅ Done!

If all steps are complete, SMS and calls should work!

---

## Quick Reference

**What you need**:
1. Account SID (from Twilio dashboard)
2. Auth Token (from Twilio dashboard - click Show)
3. Phone Number (from Phone Numbers - must have +)
4. WhatsApp Number (optional - from Messaging)

**Where to add**: `backend/.env` file

**Format**:
- Account SID: `AC...` (32 chars)
- Auth Token: Long string
- Phone Number: `+1234567890` (with country code)
- WhatsApp: `whatsapp:+1234567890`

**After adding**: Restart backend server

