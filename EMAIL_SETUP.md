# Email Setup Guide

## Quick Setup (Gmail - Easiest)

### Step 1: Create Gmail App Password

1. Go to your Google Account: https://myaccount.google.com
2. Enable **2-Step Verification** (required for App Passwords)
3. Go to **Security** > **App passwords**
4. Create a new app password for "Mail"
5. Copy the 16-character password

### Step 2: Add to Backend .env

Add these lines to `backend/.env`:

```env
# Gmail Configuration (Easiest - Recommended)
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
EMAIL_FROM=your-email@gmail.com
```

### Step 3: Restart Backend

```bash
cd backend
npm run dev
```

**That's it!** Email alerts will now work immediately.

---

## Alternative: Custom SMTP

If you want to use a different email service (Outlook, Yahoo, custom SMTP):

### Add to backend/.env:

```env
# Custom SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com
```

### Common SMTP Settings:

**Gmail:**
- Host: `smtp.gmail.com`
- Port: `587`
- Secure: `false`

**Outlook:**
- Host: `smtp-mail.outlook.com`
- Port: `587`
- Secure: `false`

**Yahoo:**
- Host: `smtp.mail.yahoo.com`
- Port: `587`
- Secure: `false`

---

## Testing Email

1. Add a contact with an email address
2. Click the SOS button
3. Check the console logs for email status
4. Check the contact's email inbox

---

## Troubleshooting

### "Email not configured" error
- Make sure you added email credentials to `.env`
- Restart the backend server after adding credentials

### "Invalid login" error
- For Gmail: Make sure you're using an **App Password**, not your regular password
- Enable 2-Step Verification first
- Double-check the email and password are correct

### Emails not arriving
- Check spam folder
- Verify email address is correct
- Check console logs for errors
- Make sure SMTP settings are correct for your email provider

---

## Benefits of Email Alerts

✅ **Works immediately** - No paid service required  
✅ **Free** - No cost per email  
✅ **Reliable** - Emails are delivered instantly  
✅ **Rich content** - HTML emails with maps link  
✅ **No setup for contacts** - Just add email address  

---

## Next Steps

After setting up email, you can also configure:
- **SMS via Twilio** (requires Twilio account)
- **WhatsApp via Twilio** (requires Twilio account + WhatsApp Business approval)
- **Phone calls via Twilio** (requires Twilio account)

See `ALERT_PLATFORMS.md` for more information.

