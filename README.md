# Eye Care Reminder Extension

A simple Chrome extension that reminds you to look away from your laptop every 20 minutes to protect your eyes.

## Features

- Plays an alert sound every 20 minutes
- Runs automatically in the background
- Minimal and lightweight

## Installation

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" in the top right corner
3. Click "Load unpacked"
4. Select the folder containing this extension
5. The extension will start working immediately

## How It Works

The extension uses the Chrome alarms API to trigger a reminder every 20 minutes. When the alarm goes off, it plays a simple beep sound to remind you to:

- Look away from your screen
- Focus on something 20 feet away for 20 seconds (following the 20-20-20 rule)
- Give your eyes a rest

## Note About Icons

For the extension to load properly, you need icon images. You can:
- Create simple 48x48 and 128x128 PNG images named `icon48.png` and `icon128.png`
- Or download free icons from websites like flaticon.com or icons8.com
- Or remove the icons section from manifest.json if you don't want icons

## Files

- `manifest.json` - Extension configuration
- `background.js` - Background service worker that manages the timer
- `offscreen.html` - Offscreen document for audio playback
- `offscreen.js` - Handles playing the beep sound

## Customization

To change the reminder interval, edit the `periodInMinutes` value in `background.js`:

```javascript
chrome.alarms.create('eyeCareReminder', {
  periodInMinutes: 20  // Change this number
});
```

To customize the beep sound, edit the parameters in `offscreen.js`:
- `oscillator.frequency.value` - Changes the pitch
- `gainNode.gain` values - Changes the volume
- `oscillator.stop` timing - Changes the duration
