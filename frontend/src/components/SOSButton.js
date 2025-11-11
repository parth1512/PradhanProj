import React, { useState, useEffect } from 'react';
import { sosAPI } from '../utils/api';
import './SOSButton.css';

const SOSButton = ({ contacts }) => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    console.log('📍 [SOS] Initializing location services...');
    
    // Request location permission on mount
    if (navigator.geolocation) {
      console.log('📍 [SOS] Requesting current location...');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          };
          console.log('✅ [SOS] Location retrieved:', loc);
          console.log(`📍 [SOS] Accuracy: ${position.coords.accuracy}m`);
          setLocation(loc);
        },
        (error) => {
          console.error('❌ [SOS] Error getting location:', error);
          console.error(`❌ [SOS] Error code: ${error.code}, Message: ${error.message}`);
          setError('Please enable location services');
        }
      );
    } else {
      console.error('❌ [SOS] Geolocation is not supported by your browser');
      setError('Geolocation is not supported by your browser');
    }

    // Watch position for real-time updates
    console.log('📍 [SOS] Starting location watch (real-time updates)...');
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const loc = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        };
        console.log('📍 [SOS] Location updated:', loc);
        setLocation(loc);
      },
      (error) => {
        console.error('❌ [SOS] Error watching location:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );

    return () => {
      console.log('📍 [SOS] Cleaning up location watch');
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  const handleSOS = async () => {
    console.log('🚨 [SOS] ========================================');
    console.log('🚨 [SOS] SOS BUTTON CLICKED');
    console.log('🚨 [SOS] ========================================');
    
    // Validation checks
    if (!location) {
      console.error('❌ [SOS] Location not available');
      setError('Location not available. Please enable location services.');
      return;
    }
    console.log('✅ [SOS] Location validated:', location);

    if (contacts.length === 0) {
      console.error('❌ [SOS] No emergency contacts found');
      setError('Please add at least one emergency contact first');
      return;
    }
    console.log(`✅ [SOS] Found ${contacts.length} emergency contact(s):`);
    contacts.forEach((contact, index) => {
      console.log(`   ${index + 1}. ${contact.name} - ${contact.phone}${contact.isPrimary ? ' (Primary)' : ''}`);
    });

    console.log('🔄 [SOS] Starting SOS alert process...');
    setLoading(true);
    setError('');
    setSuccess(false);

    const alertData = {
      latitude: location.latitude,
      longitude: location.longitude
    };
    
    console.log('📤 [SOS] Sending SOS request to backend...');
    console.log('📤 [SOS] Payload:', alertData);
    console.log('📤 [SOS] API Endpoint: POST /api/sos');

    const startTime = Date.now();

    try {
      console.log('⏳ [SOS] Waiting for server response...');
      const response = await sosAPI.sendSOS(alertData);
      const duration = Date.now() - startTime;
      
      console.log('✅ [SOS] ========================================');
      console.log('✅ [SOS] SOS ALERT SENT SUCCESSFULLY!');
      console.log('✅ [SOS] ========================================');
      console.log(`⏱️ [SOS] Response time: ${duration}ms`);
      console.log('📥 [SOS] Server response:', response.data);
      
      if (response.data.results) {
        console.log('📋 [SOS] Contact notification status:');
        response.data.results.forEach((result, index) => {
          const statusIcon = result.status === 'sent' || result.methodsSuccessful > 0 ? '✅' : '❌';
          console.log(`   ${statusIcon} ${result.contact}`);
          console.log(`      Phone: ${result.phone || 'N/A'}`);
          console.log(`      Email: ${result.email || 'N/A'}`);
          console.log(`      Methods: ${result.methodsSuccessful}/${result.methodsAttempted} successful`);
          if (result.results && result.results.length > 0) {
            result.results.forEach(method => {
              const methodIcon = method.success ? '✅' : '❌';
              console.log(`         ${methodIcon} ${method.method}: ${method.success ? 'Sent' : method.error}`);
            });
          }
          if (result.note) {
            console.log(`      Note: ${result.note}`);
          }
        });
      }
      
      if (response.data.summary) {
        console.log('📊 [SOS] Summary:');
        console.log(`   Total contacts: ${response.data.summary.totalContacts}`);
        console.log(`   Successful: ${response.data.summary.successful}`);
        console.log(`   Failed: ${response.data.summary.failed}`);
        console.log(`   Duration: ${response.data.summary.duration}`);
      }
      
      if (response.data.services) {
        console.log('🔧 [SOS] Service status:');
        console.log(`   📧 Email: ${response.data.services.emailConfigured ? '✅ Configured' : '❌ Not configured'}`);
        console.log(`   📱 SMS (Twilio): ${response.data.services.twilioConfigured ? '✅ Configured' : '❌ Not configured'}`);
        console.log(`   💬 WhatsApp: ${response.data.services.whatsappAvailable ? '✅ Available' : '❌ Not available'}`);
        
        if (!response.data.services.emailConfigured && !response.data.services.twilioConfigured) {
          console.warn('⚠️ [SOS] WARNING: No notification services configured!');
          console.warn('⚠️ [SOS] Configure email (Gmail) or Twilio to send alerts.');
          console.warn('⚠️ [SOS] See EMAIL_SETUP.md for email configuration.');
        }
      }
      
      if (response.data.mapsLink) {
        console.log('🗺️ [SOS] Location link:', response.data.mapsLink);
      }
      
      console.log('✅ [SOS] Alert process completed successfully');
      console.log('🚨 [SOS] ========================================');

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        console.log('ℹ️ [SOS] Success message cleared from UI');
      }, 5000);
    } catch (error) {
      const duration = Date.now() - startTime;
      console.error('❌ [SOS] ========================================');
      console.error('❌ [SOS] SOS ALERT FAILED!');
      console.error('❌ [SOS] ========================================');
      console.error(`⏱️ [SOS] Failed after: ${duration}ms`);
      console.error('❌ [SOS] Error details:', error);
      
      if (error.response) {
        console.error('❌ [SOS] Server responded with error:');
        console.error(`   Status: ${error.response.status}`);
        console.error(`   Message: ${error.response.data?.message || 'Unknown error'}`);
        console.error('   Full response:', error.response.data);
      } else if (error.request) {
        console.error('❌ [SOS] No response from server');
        console.error('❌ [SOS] Request was made but no response received');
        console.error('   Check if backend server is running on port 5001');
      } else {
        console.error('❌ [SOS] Error setting up request:', error.message);
      }
      
      setError(error.response?.data?.message || 'Failed to send SOS alert');
    } finally {
      setLoading(false);
      console.log('🔄 [SOS] Loading state cleared');
    }
  };

  return (
    <div className="sos-container">
      <div className="sos-info">
        <h2>Emergency SOS</h2>
        <p>Tap the button below to send your location to all emergency contacts</p>
        {location && (
          <p className="location-status">📍 Location: Ready</p>
        )}
        {error && <p className="error-text">{error}</p>}
        {success && (
          <p className="success-text">
            ✅ SOS alert sent successfully to {contacts.length} contact(s)!
          </p>
        )}
      </div>

      <button
        className={`sos-button ${loading ? 'loading' : ''} ${success ? 'success' : ''}`}
        onClick={handleSOS}
        disabled={loading || !location || contacts.length === 0}
      >
        {loading ? (
          <span>Sending...</span>
        ) : success ? (
          <span>Alert Sent!</span>
        ) : (
          <span>🚨 SOS</span>
        )}
      </button>

      {!location && (
        <p className="location-warning">
          Please enable location services to use SOS feature
        </p>
      )}
    </div>
  );
};

export default SOSButton;

