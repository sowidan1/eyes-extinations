// Listen for messages from the background script
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'playSound') {
    playBeepSound();
  }
});

// Function to generate and play a beep sound using Web Audio API
function playBeepSound() {
  // Play first beep
  playSingleBeep(800, 'sine', 0.2);

  // Play second beep after 250ms delay
  setTimeout(() => playSingleBeep(800, 'sine', 0.2), 250);

  console.log('Double beep sound played');
}

// Helper function to play a single beep
function playSingleBeep(frequency, type, duration) {
  const audioContext = new AudioContext();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  // Connect nodes
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  // Configure the beep sound
  oscillator.frequency.value = frequency; // Frequency in Hz
  oscillator.type = type; // Wave type

  // Volume envelope for a pleasant sound
  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

  // Play the sound
  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + duration);
}
