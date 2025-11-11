const express = require('express');
const Contact = require('../models/Contact');
const User = require('../models/User');
const auth = require('../middleware/auth');
const notificationService = require('../services/notificationService');

const router = express.Router();

// SOS endpoint
router.post('/', auth, async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Location coordinates are required' });
    }

    console.log('🚨 [SOS] Received SOS request:', { latitude, longitude, userId: req.user.userId });

    // Get user info
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get all emergency contacts
    const contacts = await Contact.find({ userId: req.user.userId });

    if (contacts.length === 0) {
      return res.status(400).json({ message: 'No emergency contacts found' });
    }

    console.log(`📋 [SOS] Sending alerts to ${contacts.length} contact(s)`);

    // Google Maps link
    const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;
    const location = { latitude, longitude };

    const results = [];
    const startTime = Date.now();

    // Send alerts to all contacts using multiple methods
    for (const contact of contacts) {
      try {
        console.log(`📤 [SOS] Sending alert to ${contact.name} (${contact.phone || contact.email || 'no contact info'})`);
        console.log(`📍 [SOS] Location: ${mapsLink}`);
        const result = await notificationService.sendSOSAlert(contact, user, location, mapsLink);
        results.push(result);
        console.log(`✅ [SOS] Alert sent to ${contact.name}: ${result.methodsSuccessful}/${result.methodsAttempted} methods successful`);
        
        // Log which methods succeeded
        if (result.results) {
          result.results.forEach(methodResult => {
            if (methodResult.success) {
              console.log(`   ✅ ${methodResult.method} sent successfully`);
              if (methodResult.method === 'WhatsApp') {
                console.log(`   📱 WhatsApp message includes location: ${mapsLink}`);
              }
            } else {
              console.log(`   ❌ ${methodResult.method} failed: ${methodResult.error}`);
            }
          });
        }
      } catch (error) {
        console.error(`❌ [SOS] Error sending to ${contact.name}:`, error);
        results.push({
          contact: contact.name,
          phone: contact.phone,
          email: contact.email,
          status: 'failed',
          error: error.message,
          methodsAttempted: 0,
          methodsSuccessful: 0
        });
      }
    }

    const duration = Date.now() - startTime;
    const totalSuccessful = results.filter(r => r.status === 'sent' || r.methodsSuccessful > 0).length;
    const twilioConfigured = notificationService.isTwilioConfigured();
    const emailConfigured = notificationService.isEmailConfigured();

    console.log(`✅ [SOS] Alert process completed in ${duration}ms`);
    console.log(`📊 [SOS] Successfully notified ${totalSuccessful}/${contacts.length} contacts`);

    res.json({
      message: totalSuccessful > 0 
        ? `SOS alert sent to ${totalSuccessful} contact(s)` 
        : 'SOS alert processed but no notifications were sent (check configuration)',
      results,
      location,
      mapsLink,
      summary: {
        totalContacts: contacts.length,
        successful: totalSuccessful,
        failed: contacts.length - totalSuccessful,
        duration: `${duration}ms`
      },
      services: {
        twilioConfigured,
        emailConfigured,
        whatsappAvailable: twilioConfigured && !!process.env.TWILIO_WHATSAPP_NUMBER
      }
    });
  } catch (error) {
    console.error('❌ [SOS] Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Test endpoint - shows what would be sent without actually sending
router.post('/test', auth, async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ message: 'Location coordinates are required' });
    }

    const user = await User.findById(req.user.userId);
    const contacts = await Contact.find({ userId: req.user.userId });

    const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

    res.json({
      message: 'SOS alert (test mode)',
      user: user.name,
      contacts: contacts.map(c => ({ 
        name: c.name, 
        phone: c.phone,
        email: c.email,
        notificationMethods: c.notificationMethods
      })),
      location: { latitude, longitude },
      mapsLink,
      services: {
        twilioConfigured: notificationService.isTwilioConfigured(),
        emailConfigured: notificationService.isEmailConfigured(),
        whatsappAvailable: notificationService.isTwilioConfigured() && !!process.env.TWILIO_WHATSAPP_NUMBER
      },
      note: 'This is a test. No actual alerts were sent. Configure email or Twilio to enable real alerts.'
    });
  } catch (error) {
    console.error('SOS test error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

