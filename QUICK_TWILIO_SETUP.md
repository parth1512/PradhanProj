# Quick Twilio Setup - Copy & Paste Guide

## What You Need from Twilio

Get these 4 values from your Twilio Console:

1. **Account SID** (starts with `AC...`)
2. **Auth Token** (long secret string)
3. **Phone Number** (format: `+1234567890`)
4. **WhatsApp Number** (optional, format: `whatsapp:+14155238886`)

## Where to Find Them

### Twilio Console Dashboard:
- **Account SID**: Visible on main dashboard
- **Auth Token**: Click "Show" to reveal (keep secret!)

### Phone Numbers:
- Go to **Phone Numbers** > **Manage** > **Active numbers**
- Copy your phone number (must include `+` and country code)
- For WhatsApp: Look for number with WhatsApp capability

## Add to backend/.env

Open `/Users/parth/Desktop/Saheli/backend/.env` and add these lines:

```env
TWILIO_ACCOUNT_SID=PASTE_YOUR_ACCOUNT_SID_HERE
TWILIO_AUTH_TOKEN=PASTE_YOUR_AUTH_TOKEN_HERE
TWILIO_PHONE_NUMBER=PASTE_YOUR_PHONE_NUMBER_HERE
TWILIO_WHATSAPP_NUMBER=whatsapp:PASTE_YOUR_WHATSAPP_NUMBER_HERE
```

## Example (Replace with Your Values):

```env
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=abc123def456ghi789jkl012mno345pqr678
TWILIO_PHONE_NUMBER=+15551234567
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

## Important Format Notes:

- ✅ Account SID: `AC` followed by 32 characters
- ✅ Auth Token: Long string, copy exactly
- ✅ Phone Number: Must start with `+` and country code (e.g., `+1` for US)
- ✅ WhatsApp Number: Must start with `whatsapp:` prefix

## After Adding:

1. **Save the file**
2. **Restart backend server**:
   ```bash
   cd backend
   # Stop current server (Ctrl+C)
   npm run dev
   ```
3. **Test**: Add contact and click SOS button
4. **Check console**: Should show "Twilio configured: Yes"

## Quick Test:

1. Add a contact with your phone number
2. Click SOS button
3. You should receive SMS and/or call on your phone
4. Check Twilio Console > Logs for delivery status

---

**That's it!** Once you add these 4 values, SMS and calls will work immediately.

