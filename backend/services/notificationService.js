const twilio = require('twilio');
const nodemailer = require('nodemailer');

// Initialize Twilio
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;
const twilioWhatsAppNumber = process.env.TWILIO_WHATSAPP_NUMBER; // Format: whatsapp:+14155238886

let twilioClient = null;
if (accountSid && authToken) {
  twilioClient = twilio(accountSid, authToken);
}

// Initialize Email transporter
let emailTransporter = null;
let emailConfigured = false;

const initEmailTransporter = () => {
  if (emailTransporter) return emailTransporter;

  // Support multiple email services
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD) {
    // Custom SMTP
    try {
      emailTransporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD
        }
      });
      emailConfigured = true;
      console.log('✅ Email service initialized (Custom SMTP)');
    } catch (error) {
      console.error('❌ Error initializing SMTP:', error.message);
    }
  } else if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    // Gmail (requires App Password)
    try {
      emailTransporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD
        }
      });
      emailConfigured = true;
      console.log('✅ Email service initialized (Gmail)');
    } catch (error) {
      console.error('❌ Error initializing Gmail:', error.message);
    }
  } else {
    // No email configuration
    console.log('⚠️ No email configuration found. Email alerts will not be sent.');
    console.log('⚠️ To enable email alerts, configure GMAIL_USER and GMAIL_APP_PASSWORD, or SMTP settings in .env');
    console.log('⚠️ See EMAIL_SETUP.md for setup instructions');
  }

  return emailTransporter;
};

// Initialize on module load
initEmailTransporter();

/**
 * Send SMS via Twilio
 */
const sendSMS = async (to, message) => {
  if (!twilioClient || !twilioPhone) {
    throw new Error('Twilio not configured');
  }

  try {
    // Clean phone number: remove spaces, ensure it starts with +
    let phoneNumber = to.trim().replace(/\s+/g, '');
    if (!phoneNumber.startsWith('+')) {
      // If no +, add it (assuming country code is needed)
      phoneNumber = `+${phoneNumber}`;
    }
    
    console.log(`📱 [SMS] Sending to: ${phoneNumber}`);
    console.log(`📱 [SMS] From: ${twilioPhone}`);
    console.log(`📱 [SMS] Message length: ${message.length} characters`);
    console.log(`📱 [SMS] Message includes location: ${message.includes('maps') || message.includes('Location')}`);
    
    // Log first 200 chars of message to verify location is included
    const messagePreview = message.substring(0, 200);
    console.log(`📱 [SMS] Message preview: ${messagePreview}...`);
    
    // Check if message includes location (maps link or coordinates)
    const hasLocationLink = message.includes('maps') || message.includes('https://www.google.com/maps');
    const hasLocationText = message.includes('Location') || message.includes('LOCATION');
    console.log(`📱 [SMS] Location link in message: ${hasLocationLink ? '✅ YES' : '❌ NO'}`);
    console.log(`📱 [SMS] Location text in message: ${hasLocationText ? '✅ YES' : '❌ NO'}`);
    
    // Extract location link if present
    const locationLinkMatch = message.match(/https?:\/\/[^\s\n]+/);
    const locationLink = locationLinkMatch ? locationLinkMatch[0] : 'Not found';
    console.log(`📱 [SMS] Location link found: ${locationLink}`);
    
    const result = await twilioClient.messages.create({
      body: message,
      from: twilioPhone,
      to: phoneNumber
    });
    
    console.log(`✅ [SMS] Message sent successfully. SID: ${result.sid}`);
    console.log(`✅ [SMS] Status: ${result.status}`);
    console.log(`✅ [SMS] Message body sent to Twilio (includes location: ${hasLocationLink ? '✅ YES' : '❌ NO'})`);
    
    // Verify location is in the actual message sent
    if (!hasLocationLink && !hasLocationText) {
      console.warn(`⚠️ [SMS] WARNING: Location might not be in message!`);
    } else {
      console.log(`✅ [SMS] Location verified in message: ${locationLink}`);
    }
    
    return { success: true, method: 'SMS', sid: result.sid, to: phoneNumber, status: result.status, messagePreview: messagePreview, locationLink };
  } catch (error) {
    console.error(`❌ [SMS] Error details:`, error);
    console.error(`❌ [SMS] Error code:`, error.code);
    console.error(`❌ [SMS] Error message:`, error.message);
    throw new Error(`SMS failed: ${error.message}`);
  }
};

/**
 * Send WhatsApp message via Twilio
 */
const sendWhatsApp = async (to, message) => {
  if (!twilioClient || !twilioWhatsAppNumber) {
    throw new Error('Twilio WhatsApp not configured. Add TWILIO_WHATSAPP_NUMBER to .env file');
  }

  try {
    // Clean and format phone number for WhatsApp
    // Remove any existing whatsapp: prefix and spaces
    let phoneNumber = to.replace(/^whatsapp:/, '').trim().replace(/\s+/g, '');
    
    // Ensure phone number starts with + (country code)
    if (!phoneNumber.startsWith('+')) {
      // If no +, add it (assuming country code is needed)
      phoneNumber = `+${phoneNumber}`;
    }
    
    const whatsappTo = `whatsapp:${phoneNumber}`;
    
    console.log(`💬 [WhatsApp] Sending to: ${whatsappTo}`);
    console.log(`💬 [WhatsApp] From: ${twilioWhatsAppNumber}`);
    console.log(`💬 [WhatsApp] Message length: ${message.length} characters`);
    console.log(`💬 [WhatsApp] Message includes location: ${message.includes('maps') || message.includes('Location')}`);
    
    // Extract and log the location link
    const locationLinkMatch = message.match(/https?:\/\/[^\s\n]+/);
    const locationLink = locationLinkMatch ? locationLinkMatch[0] : 'Not found';
    console.log(`💬 [WhatsApp] Location link: ${locationLink}`);
    
    // Log first 200 chars of message to verify location is included
    const messagePreview = message.substring(0, 200);
    console.log(`💬 [WhatsApp] Message preview: ${messagePreview}...`);
    console.log(`💬 [WhatsApp] Location link in message: ${message.includes('maps') ? '✅ YES' : '❌ NO'}`);
    
    const result = await twilioClient.messages.create({
      body: message,
      from: twilioWhatsAppNumber,
      to: whatsappTo
    });
    
    console.log(`✅ [WhatsApp] Message sent successfully. SID: ${result.sid}`);
    console.log(`✅ [WhatsApp] Status: ${result.status}`);
    console.log(`✅ [WhatsApp] Message body sent to Twilio (includes location link: ${locationLink})`);
    
    // Verify location is in the actual message sent
    if (!message.includes('maps') && !message.includes('Location')) {
      console.warn(`⚠️ [WhatsApp] WARNING: Location might not be in message!`);
    }
    
    return { success: true, method: 'WhatsApp', sid: result.sid, to: whatsappTo, status: result.status, locationLink, messagePreview: messagePreview };
  } catch (error) {
    console.error(`❌ [WhatsApp] Error details:`, error);
    console.error(`❌ [WhatsApp] Error code:`, error.code);
    console.error(`❌ [WhatsApp] Error message:`, error.message);
    if (error.code === 21211) {
      throw new Error(`WhatsApp failed: Invalid phone number format. Make sure it includes country code (e.g., +91 for India)`);
    }
    throw new Error(`WhatsApp failed: ${error.message}`);
  }
};

/**
 * Make phone call via Twilio
 */
const makeCall = async (to, message) => {
  if (!twilioClient || !twilioPhone) {
    throw new Error('Twilio not configured');
  }

  try {
    // Clean phone number
    let phoneNumber = to.trim().replace(/\s+/g, '');
    if (!phoneNumber.startsWith('+')) {
      phoneNumber = `+${phoneNumber}`;
    }
    
    console.log(`📞 [Call] Calling: ${phoneNumber}`);
    console.log(`📞 [Call] From: ${twilioPhone}`);
    
    // Use Twilio's demo voice endpoint
    // Note: This will make a call but won't speak the message
    // For production, set up a TwiML endpoint that speaks the emergency message
    const result = await twilioClient.calls.create({
      url: 'http://demo.twilio.com/docs/voice.xml',
      to: phoneNumber,
      from: twilioPhone
    });
    
    console.log(`✅ [Call] Call initiated. SID: ${result.sid}, Status: ${result.status}`);
    return { success: true, method: 'Call', sid: result.sid, to: phoneNumber, status: result.status };
  } catch (error) {
    console.error(`❌ [Call] Error:`, error);
    throw new Error(`Call failed: ${error.message}`);
  }
};

/**
 * Send Email
 */
const sendEmail = async (to, subject, htmlContent, textContent) => {
  const transporter = initEmailTransporter();
  if (!transporter) {
    throw new Error('Email not configured');
  }

  try {
    const fromEmail = process.env.EMAIL_FROM || process.env.GMAIL_USER || 'saheli@example.com';
    
    const result = await transporter.sendMail({
      from: `"Saheli Emergency Alert" <${fromEmail}>`,
      to: to,
      subject: subject,
      text: textContent,
      html: htmlContent
    });
    return { success: true, method: 'Email', messageId: result.messageId };
  } catch (error) {
    throw new Error(`Email failed: ${error.message}`);
  }
};

/**
 * Send SOS alert to a contact using multiple methods
 */
const sendSOSAlert = async (contact, user, location, mapsLink) => {
  const results = [];
  
  // Check if WhatsApp is available (Twilio WhatsApp configured)
  const whatsappAvailable = twilioClient && twilioWhatsAppNumber;
  
  // Default notification methods - enable WhatsApp if available
  const notificationMethods = contact.notificationMethods || {
    sms: true,
    email: true,
    whatsapp: whatsappAvailable, // Enable WhatsApp if Twilio WhatsApp is configured
    call: true
  };

  // Enhanced message with location - optimized for WhatsApp
  const message = `🚨 *SOS EMERGENCY ALERT* 🚨

*From:* ${user.name}
*Phone:* ${user.phone}
*Time:* ${new Date().toLocaleString()}

📍 *EMERGENCY LOCATION:*
${mapsLink}

*Coordinates:*
Latitude: ${location.latitude}
Longitude: ${location.longitude}

⚠️ *PLEASE HELP IMMEDIATELY!*

_Sent from Saheli - Women Safety App_`;

  // SMS message with location - clear and concise
  const smsMessage = `🚨 SOS EMERGENCY ALERT 🚨

From: ${user.name}
Phone: ${user.phone}
Time: ${new Date().toLocaleString()}

📍 EMERGENCY LOCATION:
${mapsLink}

Coordinates:
Latitude: ${location.latitude}
Longitude: ${location.longitude}

⚠️ PLEASE HELP IMMEDIATELY!

Sent from Saheli - Women Safety App`;

  const emailSubject = `🚨 SOS Alert from ${user.name}`;
  const emailHtml = `
    <html>
      <body style="font-family: Arial, sans-serif; padding: 20px;">
        <h2 style="color: #dc3545;">🚨 SOS EMERGENCY ALERT</h2>
        <p><strong>From:</strong> ${user.name} (${user.phone})</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        <hr>
        <h3>Emergency Location:</h3>
        <p><a href="${mapsLink}" style="color: #007bff; text-decoration: none;">View Location on Google Maps</a></p>
        <p><strong>Coordinates:</strong></p>
        <ul>
          <li>Latitude: ${location.latitude}</li>
          <li>Longitude: ${location.longitude}</li>
        </ul>
        <hr>
        <p style="color: #dc3545; font-weight: bold;">Please help immediately!</p>
        <p><small>This is an automated alert from Saheli - Women Safety App</small></p>
      </body>
    </html>
  `;
  const emailText = message;

  // Try SMS
  if (notificationMethods.sms && contact.phone) {
    try {
      console.log(`📱 [SOS] Attempting to send SMS to ${contact.name} (${contact.phone})`);
      console.log(`📱 [SOS] SMS message includes location: ${mapsLink}`);
      const result = await sendSMS(contact.phone, smsMessage);
      results.push({ method: 'SMS', ...result });
      console.log(`✅ [SOS] SMS sent successfully to ${contact.name}`);
    } catch (error) {
      console.error(`❌ [SOS] SMS failed for ${contact.name}:`, error.message);
      results.push({ method: 'SMS', success: false, error: error.message });
    }
  } else {
    if (!notificationMethods.sms) {
      console.log(`⚠️ [SOS] SMS disabled for ${contact.name}`);
    }
    if (!contact.phone) {
      console.log(`⚠️ [SOS] No phone number for ${contact.name} - SMS skipped`);
    }
  }

  // Try Email
  if (notificationMethods.email && contact.email) {
    try {
      const result = await sendEmail(contact.email, emailSubject, emailHtml, emailText);
      results.push({ method: 'Email', ...result });
    } catch (error) {
      results.push({ method: 'Email', success: false, error: error.message });
    }
  }

  // Try WhatsApp (only if WhatsApp is available and enabled)
  if (notificationMethods.whatsapp && contact.phone && whatsappAvailable) {
    try {
      console.log(`💬 [SOS] ========================================`);
      console.log(`💬 [SOS] SENDING WHATSAPP TO ${contact.name}`);
      console.log(`💬 [SOS] ========================================`);
      console.log(`💬 [SOS] Phone: ${contact.phone}`);
      console.log(`💬 [SOS] Location: ${mapsLink}`);
      console.log(`💬 [SOS] Coordinates: ${location.latitude}, ${location.longitude}`);
      
      // WhatsApp message with enhanced formatting and location
      // IMPORTANT: This message MUST include the location link
      const whatsappMessage = `🚨 *SOS EMERGENCY ALERT* 🚨

*From:* ${user.name}
*Phone:* ${user.phone}
*Time:* ${new Date().toLocaleString()}

📍 *EMERGENCY LOCATION:*
${mapsLink}

*Coordinates:*
• Latitude: ${location.latitude}
• Longitude: ${location.longitude}

⚠️ *PLEASE HELP IMMEDIATELY!*

Click the link above to view location on Google Maps.

_Sent from Saheli - Women Safety App_`;
      
      // Verify location is in WhatsApp message BEFORE sending
      console.log(`📍 [SOS] Verifying location in WhatsApp message...`);
      console.log(`📍 [SOS] Location in WhatsApp: ${whatsappMessage.includes(mapsLink) ? '✅ YES' : '❌ NO'}`);
      console.log(`📍 [SOS] Coordinates in WhatsApp: ${whatsappMessage.includes(location.latitude.toString()) ? '✅ YES' : '❌ NO'}`);
      
      if (!whatsappMessage.includes(mapsLink)) {
        console.error(`❌ [SOS] CRITICAL ERROR: Location link NOT in WhatsApp message!`);
        console.error(`❌ [SOS] This should never happen! mapsLink: ${mapsLink}`);
      }
      
      const result = await sendWhatsApp(contact.phone, whatsappMessage);
      results.push({ method: 'WhatsApp', ...result });
      
      console.log(`✅ [SOS] WHATSAPP SENT SUCCESSFULLY to ${contact.name}`);
      console.log(`✅ [WhatsApp] SID: ${result.sid}`);
      console.log(`✅ [WhatsApp] Status: ${result.status}`);
      console.log(`✅ [WhatsApp] Location link was included: ${whatsappMessage.includes(mapsLink) ? '✅ YES' : '❌ NO'}`);
      console.log(`💬 [SOS] ========================================`);
    } catch (error) {
      console.error(`❌ [SOS] ========================================`);
      console.error(`❌ [SOS] WHATSAPP FAILED for ${contact.name}`);
      console.error(`❌ [SOS] ========================================`);
      console.error(`❌ [SOS] Error: ${error.message}`);
      console.error(`❌ [SOS] Error code: ${error.code || 'N/A'}`);
      results.push({ method: 'WhatsApp', success: false, error: error.message });
    }
  } else if (notificationMethods.whatsapp && contact.phone && !whatsappAvailable) {
    // WhatsApp requested but not configured
    console.log(`⚠️ [SOS] WhatsApp requested for ${contact.name} but not configured.`);
    console.log(`⚠️ [SOS] Current TWILIO_WHATSAPP_NUMBER: ${process.env.TWILIO_WHATSAPP_NUMBER || 'Not set'}`);
    console.log(`⚠️ [SOS] Add TWILIO_WHATSAPP_NUMBER to .env file`);
    results.push({ 
      method: 'WhatsApp', 
      success: false, 
      error: 'WhatsApp not configured. Add TWILIO_WHATSAPP_NUMBER to .env file' 
    });
  } else {
    console.log(`⚠️ [SOS] WhatsApp skipped for ${contact.name}:`, {
      whatsappEnabled: notificationMethods.whatsapp,
      hasPhone: !!contact.phone,
      whatsappAvailable: whatsappAvailable
    });
  }

  // Try Call
  if (notificationMethods.call && contact.phone) {
    try {
      const result = await makeCall(contact.phone, message);
      results.push({ method: 'Call', ...result });
    } catch (error) {
      results.push({ method: 'Call', success: false, error: error.message });
    }
  }

  // Determine overall status
  const successfulMethods = results.filter(r => r.success);
  const failedMethods = results.filter(r => !r.success);

  return {
    contact: contact.name,
    phone: contact.phone,
    email: contact.email,
    methodsAttempted: results.length,
    methodsSuccessful: successfulMethods.length,
    methodsFailed: failedMethods.length,
    results: results,
    status: successfulMethods.length > 0 ? 'sent' : 'failed',
    note: successfulMethods.length > 0 
      ? `Sent via: ${successfulMethods.map(r => r.method).join(', ')}`
      : 'All notification methods failed'
  };
};

module.exports = {
  sendSOSAlert,
  sendSMS,
  sendWhatsApp,
  sendEmail,
  makeCall,
  isTwilioConfigured: () => {
    return !!twilioClient && !!twilioPhone;
  },
  isEmailConfigured: () => {
    return emailConfigured && !!emailTransporter;
  }
};

