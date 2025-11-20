// State management
let isListening = false;
let isSpeaking = false;
let recognition = null;
let synthesis = window.speechSynthesis;
let currentUtterance = null;

// DOM elements
const micButton = document.getElementById('micButton');
const stopButton = document.getElementById('stopButton');
const status = document.getElementById('status');
const transcriptText = document.getElementById('transcriptText');
const settingsButton = document.getElementById('settingsButton');
const settingsPanel = document.getElementById('settingsPanel');
const apiKeyInput = document.getElementById('apiKey');
const saveSettingsButton = document.getElementById('saveSettings');
const closeSettingsButton = document.getElementById('closeSettings');

// Initialize speech recognition
function initSpeechRecognition() {
  if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
    updateStatus('Speech recognition not supported', 'error');
    return null;
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognizer = new SpeechRecognition();

  recognizer.continuous = false;
  recognizer.interimResults = true;
  recognizer.lang = 'en-US';

  recognizer.onstart = () => {
    console.log('Speech recognition started');
    isListening = true;
    updateStatus('Listening...', 'listening');
    micButton.classList.add('listening');
  };

  recognizer.onresult = (event) => {
    let interimTranscript = '';
    let finalTranscript = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript += transcript;
      } else {
        interimTranscript += transcript;
      }
    }

    if (interimTranscript) {
      transcriptText.textContent = `You: ${interimTranscript}`;
    }

    if (finalTranscript) {
      transcriptText.textContent = `You: ${finalTranscript}`;
      handleUserInput(finalTranscript);
    }
  };

  recognizer.onerror = (event) => {
    console.error('Speech recognition error:', event.error);
    updateStatus(`Error: ${event.error}`, 'error');
    resetMicButton();
  };

  recognizer.onend = () => {
    console.log('Speech recognition ended');
    isListening = false;
    resetMicButton();
  };

  return recognizer;
}

// Handle user speech input
async function handleUserInput(text) {
  updateStatus('Processing...', 'processing');

  try {
    const apiKey = await getApiKey();
    if (!apiKey) {
      updateStatus('Please set API key in settings', 'error');
      transcriptText.textContent = 'Error: API key not configured';
      return;
    }

    const response = await queryClaude(text, apiKey);
    transcriptText.textContent = `Claude: ${response}`;

    // Convert response to speech
    speakText(response);
  } catch (error) {
    console.error('Error processing input:', error);
    updateStatus('Error processing request', 'error');
    transcriptText.textContent = `Error: ${error.message}`;
  }
}

// Query Claude API
async function queryClaude(text, apiKey) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      system: 'You are a helpful voice assistant. Keep your responses concise and conversational, like Siri or Google Assistant. Aim for responses under 3 sentences when possible.',
      messages: [{
        role: 'user',
        content: text
      }]
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error?.message || 'API request failed');
  }

  const data = await response.json();
  return data.content[0].text;
}

// Text-to-speech
function speakText(text) {
  // Stop any ongoing speech
  synthesis.cancel();

  currentUtterance = new SpeechSynthesisUtterance(text);
  currentUtterance.rate = 1.0;
  currentUtterance.pitch = 1.0;
  currentUtterance.volume = 1.0;

  currentUtterance.onstart = () => {
    isSpeaking = true;
    updateStatus('Speaking...', 'speaking');
    stopButton.disabled = false;
  };

  currentUtterance.onend = () => {
    isSpeaking = false;
    updateStatus('Ready to listen', '');
    stopButton.disabled = true;
  };

  currentUtterance.onerror = (event) => {
    console.error('Speech synthesis error:', event);
    isSpeaking = false;
    updateStatus('Error speaking response', 'error');
    stopButton.disabled = true;
  };

  synthesis.speak(currentUtterance);
}

// Update status display
function updateStatus(message, className) {
  status.querySelector('p').textContent = message;
  status.className = 'status';
  if (className) {
    status.classList.add(className);
  }
}

// Reset mic button state
function resetMicButton() {
  isListening = false;
  micButton.classList.remove('listening');
  if (!isSpeaking) {
    updateStatus('Ready to listen', '');
  }
}

// Event listeners
micButton.addEventListener('click', () => {
  if (isListening) {
    recognition?.stop();
  } else {
    if (!recognition) {
      recognition = initSpeechRecognition();
    }
    if (recognition) {
      recognition.start();
    }
  }
});

stopButton.addEventListener('click', () => {
  synthesis.cancel();
  isSpeaking = false;
  updateStatus('Ready to listen', '');
  stopButton.disabled = true;
});

settingsButton.addEventListener('click', () => {
  settingsPanel.classList.remove('hidden');
  loadApiKey();
});

closeSettingsButton.addEventListener('click', () => {
  settingsPanel.classList.add('hidden');
});

saveSettingsButton.addEventListener('click', async () => {
  const apiKey = apiKeyInput.value.trim();
  if (apiKey) {
    await chrome.storage.local.set({ apiKey });
    settingsPanel.classList.add('hidden');
    updateStatus('Settings saved', '');
  }
});

// Storage helpers
async function getApiKey() {
  const result = await chrome.storage.local.get('apiKey');
  return result.apiKey;
}

async function loadApiKey() {
  const apiKey = await getApiKey();
  if (apiKey) {
    apiKeyInput.value = apiKey;
  }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  recognition = initSpeechRecognition();
  if (!recognition) {
    micButton.disabled = true;
  }
});
