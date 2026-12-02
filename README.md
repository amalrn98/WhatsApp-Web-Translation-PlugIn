# WhatsApp Flag Translator

> **Legacy project:** WhatsApp now provides built-in message translation. This repository is retained for historical reference and maintenance of the independent flag-reaction extension. It is not an official WhatsApp project and is not actively developed as a competing translator. The extension may stop working when WhatsApp Web changes its interface or when third-party translation providers change availability.

Translate WhatsApp Web messages by reacting with a supported language flag. The extension detects the reaction, resolves its target language, and displays the translation alongside the original message.

**Maintainer:** Amal Nair · Discord: [@mythicavalon](https://discord.com/users/mythicavalon)

## Project status

This is a legacy clean-up release. Prefer WhatsApp's built-in translation for ordinary use. The extension remains available for users who want to inspect, fork, or experiment with the original flag-reaction workflow. No compatibility guarantee is made for current WhatsApp Web releases.

## Features
- Flag-reaction translation with conservative message association.
- LibreTranslate with MyMemory fallback.
- Failed translations are errors, never fabricated translations.
- Bounded in-memory LRU cache.
- Centralised settings shared by popup and content script.
- Manifest V3, no build step or runtime dependencies.
- Automated Node.js unit tests.

## Install
1. Clone or download this repository.
2. Open chrome://extensions in Chromium, or about:debugging#/runtime/this-firefox in Firefox.
3. Enable developer mode in Chromium, or choose Load Temporary Add-on in Firefox.
4. Load `extension/` in Chromium. For Firefox, load `extension/manifest.firefox.json` using Load Temporary Add-on.
5. Open or refresh https://web.whatsapp.com/.

## Use
React to a message with a supported flag. The extension translates that message into the language associated with the flag. If it cannot confidently identify the owning message, it ignores the reaction rather than guessing.

## Supported flags
🇺🇸 🇬🇧 English · 🇪🇸 Spanish · 🇫🇷 French · 🇩🇪 German · 🇮🇹 Italian · 🇵🇹 Portuguese · 🇧🇷 Brazilian Portuguese · 🇷🇺 Russian · 🇯🇵 Japanese · 🇰🇷 Korean · 🇨🇳 Chinese · 🇳🇱 Dutch · 🇸🇪 Swedish · 🇳🇴 Norwegian · 🇩🇰 Danish · 🇫🇮 Finnish · 🇵🇱 Polish · 🇨🇿 Czech · 🇸🇰 Slovak · 🇭🇺 Hungarian · 🇬🇷 Greek · 🇹🇷 Turkish · 🇮🇳 Hindi · 🇹🇭 Thai · 🇻🇳 Vietnamese · 🇮🇩 Indonesian · 🇲🇾 Malay · 🇵🇭 Filipino · 🇸🇦 🇦🇪 🇪🇬 Arabic · 🇮🇱 Hebrew · 🇺🇦 Ukrainian · 🇷🇴 Romanian · 🇧🇬 Bulgarian · 🇭🇷 Croatian · 🇸🇮 Slovenian · 🇱🇹 Lithuanian · 🇱🇻 Latvian · 🇪🇪 Estonian.

## Privacy
A translation request sends the selected message text to an external provider. The implementation tries a public LibreTranslate instance and then MyMemory. Provider availability, rate limits, retention, and terms are controlled by those providers. Do not use this extension for confidential or sensitive conversations unless you accept that disclosure. No message history is uploaded proactively. Results are cached only in page memory.

## Settings
The popup controls duration, bubble scale, auto-hide, flag visibility, session caching, and debug logging. Settings use the single translatorSettings storage key.

## Development
Requires Node.js 20 or newer. Run npm test. No dependency installation is required.

## Layout
- extension/manifest.json: Manifest V3 configuration.
- extension/src/: core logic and WhatsApp DOM adapter.
- extension/popup/: settings interface.
- tests/: automated tests.
- docs/: architecture and privacy notes.

## Browser support
The Chromium package uses a Manifest V3 service worker to make cross-origin translation requests with declared host permissions. Firefox uses `manifest.firefox.json` with its MV3 background-script format. The two manifests share the same source files.

## Compatibility
WhatsApp Web has no stable public DOM API for reactions. Its markup can change without notice. The extension deliberately fails closed when it cannot identify the exact owning message. Unit tests do not replace manual testing in current Chromium and Firefox releases. Validate incoming and outgoing messages, multiple reactions, chat switching, long and multilingual messages, provider outages, and navigation before publishing.

## License
Copyright (C) 2026 Amal Nair. Licensed under GNU GPL version 3 or (at your option) any later version. See LICENSE and https://www.gnu.org/licenses/gpl-3.0.html.
