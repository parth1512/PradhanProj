# Console Logging Guide

## Overview
The frontend now includes comprehensive console logging to track the progress of SOS alerts and other operations. All logs are prefixed with tags like `[SOS]`, `[API]`, and `[Dashboard]` for easy filtering.

## Viewing Console Logs

### In Browser:
1. Open your browser's Developer Tools (F12 or Cmd+Option+I on Mac)
2. Go to the **Console** tab
3. Filter logs by typing `[SOS]` in the console filter box

## What Gets Logged

### 1. Location Services Initialization
When the SOS component loads:
- `📍 [SOS] Initializing location services...`
- `📍 [SOS] Requesting current location...`
- `✅ [SOS] Location retrieved:` (with coordinates)
- `📍 [SOS] Accuracy: Xm` (location accuracy in meters)
- `📍 [SOS] Location updated:` (when location changes)

### 2. SOS Button Click
When user clicks the SOS button:
- `🚨 [SOS] SOS BUTTON CLICKED`
- `✅ [SOS] Location validated:` (location coordinates)
- `✅ [SOS] Found X emergency contact(s):` (list of contacts)
- Each contact: `1. Name - Phone (Primary)` if applicable

### 3. API Request
When sending SOS alert:
- `🔄 [SOS] Starting SOS alert process...`
- `📤 [SOS] Sending SOS request to backend...`
- `📤 [SOS] Payload:` (location data)
- `📤 [SOS] API Endpoint: POST /api/sos`
- `🌐 [API] Making SOS request:` (request details)
- `⏳ [SOS] Waiting for server response...`

### 4. Server Response
When server responds:
- `🌐 [API] SOS response received:` (response details)
- `✅ [SOS] SOS ALERT SENT SUCCESSFULLY!`
- `⏱️ [SOS] Response time: Xms` (how long it took)
- `📥 [SOS] Server response:` (full response data)

### 5. Contact Notification Status
For each emergency contact:
- `✅ Contact Name (Phone): sent` (success)
- `⏳ Contact Name (Phone): queued` (Twilio not configured)
- `❌ Contact Name (Phone): failed` (error)
- Notes and errors for each contact

### 6. Additional Info
- `🗺️ [SOS] Location link:` (Google Maps link)
- `📞 [SOS] Twilio configured: Yes/No`
- `⚠️ [SOS] Twilio not configured - SMS/calls were not sent` (if applicable)

### 7. Errors
If something goes wrong:
- `❌ [SOS] SOS ALERT FAILED!`
- `❌ [SOS] Failed after: Xms`
- Detailed error information
- Server error status and message
- Network error details

### 8. Dashboard Operations
When loading contacts:
- `📇 [Dashboard] Loading emergency contacts...`
- `✅ [Dashboard] Loaded X emergency contact(s)`
- List of all contacts with details

## Filtering Logs

### In Browser Console:
- Type `[SOS]` to see only SOS-related logs
- Type `[API]` to see only API-related logs
- Type `[Dashboard]` to see only Dashboard logs
- Type `✅` to see only success messages
- Type `❌` to see only error messages

### Example Filter Queries:
- `[SOS] ✅` - Only successful SOS operations
- `[SOS] ❌` - Only SOS errors
- `Response time` - See performance metrics
- `Contact` - See contact-related logs

## Testing

1. Open the app in your browser
2. Open Developer Tools Console
3. Navigate to the Dashboard
4. Click the SOS button
5. Watch the console for detailed progress logs

## Log Levels

- **Info (ℹ️)**: General information
- **Success (✅)**: Successful operations
- **Warning (⚠️)**: Warnings (non-critical)
- **Error (❌)**: Errors and failures
- **Progress (🔄)**: Operations in progress
- **Location (📍)**: Location-related logs
- **API (🌐)**: API requests/responses
- **Alert (🚨)**: SOS alert operations

## Benefits

1. **Debugging**: Easily identify where issues occur
2. **Performance**: See response times and bottlenecks
3. **Tracking**: Monitor which contacts were notified
4. **Troubleshooting**: Detailed error information
5. **Development**: Understand the flow of operations

## Notes

- All logs are client-side only (not sent to server)
- Logs don't affect app performance
- You can disable logs in production by removing console statements
- Logs are cleared when you refresh the page

