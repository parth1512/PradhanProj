# Twilio Setup Guide

## Twilio Credentials You Need

After signing up for Twilio, you need these 3-4 pieces of information:

1. **Account SID** - Your Twilio account identifier
2. **Auth Token** - Your Twilio authentication token
3. **Phone Number** - Your Twilio phone number (for SMS and calls)
4. **WhatsApp Number** (Optional) - For WhatsApp messages

## Where to Find These in Twilio

### Step 1: Get Account SID and Auth Token

1. Log in to your Twilio Console: https://console.twilio.com
2. You'll see your **Account SID** on the dashboard (starts with `AC...`)
3. Click "Show" next to Auth Token to reveal it
4. **Copy both values** - you'll need them

### Step 2: Get Your Twilio Phone Number

1. In Twilio Console, go to **Phone Numbers** > **Manage** > **Active numbers**
2. If you don't have a number, click **Buy a number**
3. Choose a number (select country and capabilities: SMS, Voice)
4. Copy the phone number (format: `+1234567890`)

### Step 3: Get WhatsApp Number (Optional)

1. In Twilio Console, go to **Messaging** > **Try it out** > **Send a WhatsApp message**
2. You'll see a WhatsApp sandbox number (format: `whatsapp:+14155238886`)
3. Or go to **Phone Numbers** > **Manage** > **Active numbers**
4. Look for a number with WhatsApp capability
5. Format: `whatsapp:+14155238886`

## Where to Add Credentials

### Add to `backend/.env` file:

```env
# Twilio Credentials
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

## Step-by-Step Instructions

### 1. Open the backend .env file:

```bash
cd /Users/parth/Desktop/Saheli/backend
nano .env
```

Or open it in your code editor.

### 2. Add these lines (replace with your actual values):

```env
# Twilio Credentials
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=your_actual_auth_token_here
TWILIO_PHONE_NUMBER=+1234567890
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

### 3. Important Notes:

- **Account SID**: Starts with `AC`, copy exactly as shown
- **Auth Token**: Long string, copy exactly (it's secret!)
- **Phone Number**: Must include country code with `+` (e.g., `+1` for US)
- **WhatsApp Number**: Optional, format must be `whatsapp:+number`

### 4. Save the file and restart backend:

```bash
# Stop the current backend (Ctrl+C)
# Then restart:
npm run dev
```

## Example .env File

Here's what your complete `.env` file should look like:

```env
PORT=5001
MONGODB_URI=mongodb://localhost:27017/saheli
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Email Configuration (Optional but recommended)
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com

# Twilio Credentials
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcdef
TWILIO_AUTH_TOKEN=abc123def456ghi789jkl012mno345pqr
TWILIO_PHONE_NUMBER=+15551234567
TWILIO_WHATSAPP_NUMBER=whatsapp:+14155238886
```

## Verify Setup

### 1. Check Backend Logs:

After restarting, you should see in the console:
```
✅ Email service initialized (if email configured)
```

### 2. Test the Setup:

1. Add a contact with a phone number
2. Click the SOS button
3. Check console logs - you should see:
   ```
   📱 SMS (Twilio): ✅ Configured
   💬 WhatsApp: ✅ Available (if WhatsApp number configured)
   ```

### 3. Check Twilio Console:

- Go to **Logs** > **Messaging** to see SMS attempts
- Go to **Logs** > **Calls** to see call attempts
- Go to **Monitor** > **Logs** > **Errors** to see any issues

## Troubleshooting

### "Twilio not configured" error
- Check that all values are in `.env` file
- Make sure there are no extra spaces
- Restart the backend server
- Check that values are correct (no typos)

### SMS not sending
- Verify phone number format: `+1234567890` (with country code)
- Check Twilio console for error messages
- Verify your Twilio account has credits
- Check that the phone number has SMS capability

### WhatsApp not working
- Verify WhatsApp number format: `whatsapp:+14155238886`
- Make sure you've joined the Twilio WhatsApp sandbox
- Send "join [your-code]" to the sandbox number first
- Check Twilio console for WhatsApp errors

### Calls not working
- Verify phone number has Voice capability
- Check Twilio console for call logs
- Verify your Twilio account has credits
- Make sure `TWILIO_PHONE_NUMBER` is set correctly

## Security Notes

⚠️ **Important Security Tips:**

1. **Never commit `.env` file to Git** (it's already in .gitignore)
2. **Keep your Auth Token secret** - it's like a password
3. **Don't share your credentials** publicly
4. **Rotate credentials** if they're compromised

## What Each Credential Does

- **TWILIO_ACCOUNT_SID**: Identifies your Twilio account
- **TWILIO_AUTH_TOKEN**: Authenticates API requests
- **TWILIO_PHONE_NUMBER**: Number used to send SMS and make calls
- **TWILIO_WHATSAPP_NUMBER**: Number used to send WhatsApp messages

## Next Steps

After adding credentials:

1. ✅ Restart the backend server
2. ✅ Add a contact with phone number
3. ✅ Test SOS button
4. ✅ Check console logs for status
5. ✅ Verify alerts received on contact's phone

## Need Help?

- Check Twilio Console for detailed logs
- See console output for error messages
- Verify all credentials are correct
- Make sure backend server is restarted

---

**Remember**: After adding credentials, you MUST restart the backend server for changes to take effect!

