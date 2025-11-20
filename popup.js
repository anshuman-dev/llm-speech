// Voice Claude - Popup Script

const autoSpeakToggle = document.getElementById('autoSpeakToggle');
const pageStatus = document.getElementById('pageStatus');

// Load settings
chrome.storage.local.get(['autoSpeak'], (result) => {
  autoSpeakToggle.checked = result.autoSpeak || false;
});

// Save auto-speak setting
autoSpeakToggle.addEventListener('change', () => {
  const autoSpeak = autoSpeakToggle.checked;
  chrome.storage.local.set({ autoSpeak }, () => {
    console.log('Auto-speak setting saved:', autoSpeak);
  });
});

// Check if current tab is claude.ai
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  if (tabs[0]?.url?.includes('claude.ai')) {
    pageStatus.textContent = 'Claude.ai detected';
    pageStatus.classList.add('active');
  } else {
    pageStatus.textContent = 'Not on Claude.ai';
    pageStatus.classList.remove('active');
  }
});
