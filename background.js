// Create alarm when extension is installed
chrome.runtime.onInstalled.addListener(() => {
  console.log('Eye Care Reminder extension installed');
  createAlarm();
});

// Create alarm when browser starts (if extension was already installed)
chrome.runtime.onStartup.addListener(() => {
  createAlarm();
});

// Function to create the alarm
function createAlarm() {
  chrome.alarms.create('eyeCareReminder', {
    periodInMinutes: 20
  });
  console.log('Eye care alarm set for every 20 minutes');
}

// Listen for alarm
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'eyeCareReminder') {
    playAlertSound();
  }
});

// Function to play alert sound using offscreen document
async function playAlertSound() {
  try {
    // Create offscreen document if it doesn't exist
    const existingContexts = await chrome.runtime.getContexts({
      contextTypes: ['OFFSCREEN_DOCUMENT']
    });

    if (existingContexts.length === 0) {
      await chrome.offscreen.createDocument({
        url: 'offscreen.html',
        reasons: ['AUDIO_PLAYBACK'],
        justification: 'Play reminder sound for eye care'
      });
    }

    // Send message to offscreen document to play sound
    chrome.runtime.sendMessage({ action: 'playSound' });
    console.log('Eye care reminder triggered - playing sound');
  } catch (error) {
    console.error('Error playing sound:', error);
  }
}
