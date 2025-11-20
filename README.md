# Voice Claude

A browser extension that enables voice-based interaction with Claude AI, creating a conversational interface similar to Siri or Google Assistant.

## Features

- **Voice Input**: Speak naturally to interact with Claude
- **Real-time Speech Recognition**: Uses Web Speech API for fast, accurate transcription
- **Natural Voice Output**: Claude's responses are spoken back to you
- **Conversational UI**: Simple, intuitive interface with visual feedback
- **Privacy-focused**: Your API key is stored locally in the browser

## Installation

### Chrome/Edge

1. Clone this repository or download the source code
2. Open Chrome/Edge and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the project directory
5. The Voice Claude extension should now appear in your extensions

### Configuration

1. Click the Voice Claude extension icon in your browser toolbar
2. Click the settings button (⚙️)
3. Enter your Claude API key (get one at https://console.anthropic.com/)
4. Click Save

## Usage

1. Click the Voice Claude extension icon
2. Click the microphone button
3. Speak your question or request
4. Wait for Claude to process and respond
5. Listen to the spoken response
6. Click the stop button to interrupt playback if needed

## Technical Stack

- **Speech-to-Text**: Web Speech API (built-in browser support)
- **AI Processing**: Claude API (Sonnet 3.5)
- **Text-to-Speech**: Web Speech Synthesis API (built-in browser support)
- **Target Browsers**: Chrome, Edge (primary), Firefox (limited support)

## Browser Compatibility

- ✅ Chrome: Full support
- ✅ Edge: Full support
- ⚠️ Firefox: Limited speech recognition support
- ❌ Safari: Not recommended (poor Web Speech API support)

## Development

The extension consists of:
- `manifest.json`: Extension configuration
- `popup.html`: UI structure
- `popup.css`: Styling and animations
- `popup.js`: Core functionality (speech recognition, API calls, TTS)

## Future Improvements

- Upgrade to premium TTS (ElevenLabs or OpenAI TTS)
- Add conversation history
- Support for multiple languages
- Offline mode with local LLM
- Desktop and mobile apps

## Privacy

- Your API key is stored locally using Chrome's storage API
- No data is sent to third parties except Claude API
- Speech recognition is processed by your browser's built-in service

## License

MIT

## Contributing

Contributions welcome! Please feel free to submit a Pull Request.
