# t611 — OCS Chrome Display

Manifest V3 browser extension that detects structured chat messages across multiple AI platforms, highlights OCS Space-format section headers (lines beginning with `⫻`, U+2AFB), and lets you fold and jump those sections.

Primary value: make long, multi-section OCS responses easier to scan, navigate, and work with inside existing chat UIs.

## Status

**v0.2.0** — phase 2 (parser and navigation).

- Parser aligned to t333 canon 2.4.0-draft (SPEC §2). Only U+2AFB at line start is a header. Type, scope, and value are split. Scopes such as `obj` and `tas` are not types. `x-t<digits>` extension namespaces are known.
- Legacy sigils `×` (U+00D7) and `⨻` (U+2A3B) are ignored unless “Normalise legacy sigils” is on.
- Known types from t333 spaces and the t492 playbook: data, cmd, logic, flow, plan, display, context, protocol, query, end, kicklang, team, layer, rule, spec, tas.
- Type-aware header styles and per-section collapse.
- Floating outline with click-to-jump. Open/closed state is remembered.
- Site adapters for Grok, ChatGPT, Claude, and Gemini (innermost message container).
- Popup settings kept in `chrome.storage.local`.
- Shortcuts: Alt+J / Alt+K move, Alt+[ fold, Alt+] open, Alt+O outline.

## Load unpacked

1. Clone this repo
2. Open `chrome://extensions`
3. Enable Developer mode
4. Click “Load unpacked” and select the cloned folder
5. Reload the extension after changes, then refresh AI chat tabs

After changing normalisation or fold-by-default, refresh the chat so existing messages re-parse.

## Next

Phase 3: theming depth, export, optional overlay re-render, nested sections if a message needs them.

## Related

- [t333](https://github.com/deniskropp/t333) — OCS Substrate / KickLang Space format
- [t492](https://github.com/deniskropp/t492) — KickLang Meta-Playbook
- Other OCS/Display engines: t480, t482, t484, t495
