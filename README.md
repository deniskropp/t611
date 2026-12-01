# t611 — OCS Chrome Display

Manifest V3 browser extension that detects structured chat messages across multiple AI platforms, highlights OCS Space-format section headers (lines beginning with `×`), and progressively enables richer visual rendering, navigation, and interaction with OCS-structured content.

Primary value: make long, multi-section OCS responses (and any similarly structured AI output) easier to scan, navigate, and work with inside existing chat UIs.

## Status

Scaffold v0.1.4.1 uploaded from local `ocs-display-extension`.

- Parser with known-type filter and type/subtype/id extraction
- Type-aware highlighter
- Floating outline panel with click-to-jump
- Popup enable/disable toggle via chrome.storage
- Content scripts matched to grok.com, chatgpt.com, claude.ai, gemini.google.com

## Load unpacked

1. Clone this repo
2. Open `chrome://extensions`
3. Enable Developer mode
4. Click “Load unpacked” and select the cloned folder
5. Reload the extension after changes, then refresh AI chat tabs

## Next steps

- Align `KNOWN_TYPES` and regex with current OCS canon (t333)
- Add site-specific adapters for reliable message container detection
- Collapse/expand sections
- Progressive visual rendering and theming aligned with OCS/Display
- Export structured message

See roadmap discussion in project context.

## Related

- [t333](https://github.com/deniskropp/t333) — OCS Substrate / KickLang Space format
- [t492](https://github.com/deniskropp/t492) — KickLang Meta-Playbook
- Other OCS/Display engines: t480, t482, t484, t495
