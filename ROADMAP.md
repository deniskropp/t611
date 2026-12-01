# OCS/Display Chrome Extension — Feature Roadmap

**Project:** t611 — OCS Chrome Display  
**Version:** 0.2.0  
**Date:** 2026-12-01  
**Status:** Phase 2 landed in the extension (v0.2.0)

## 1. Purpose

A Manifest V3 browser extension that detects structured chat messages across multiple AI platforms, highlights OCS Space-format section headers (lines beginning with `⫻`, U+2AFB), and progressively enables richer visual rendering, navigation, and interaction with OCS-structured content.

Primary value: make long, multi-section OCS responses (and any similarly structured AI output) easier to scan, navigate, and work with inside existing chat UIs.

## 2. Target Platforms (Initial)

- Grok / xAI chat interfaces (`grok.com`, `grok.x.ai`)
- ChatGPT (`chatgpt.com`)
- Claude (`claude.ai`)
- Gemini (`gemini.google.com`)

Approach: content scripts with a shared core parser + thin site adapters for DOM selectors and message containers. The innermost matching container wins.

## 3. Feature Tiers

### MVP (Phase 1) — done in v0.1.4.1
- Detect chat message containers on supported sites
- Parse message text for lines starting with `⫻` (section headers)
- Visually highlight section headers (type-aware CSS classes)
- Floating outline panel with click-to-jump (type-coloured)
- Basic on/off toggle via extension popup + chrome.storage
- Manifest V3 content-script injection on major chat domains
- Known-type filter to reduce prose false positives
- Debounced MutationObserver for dynamic chats

### Core (Phase 2) — done in v0.2.0
- Full section parser (header + body, type / scope / value)
- Collapse/expand individual sections
- Persistent user settings (highlight, fold-by-default, legacy normalisation, unknown types, per-site)
- Site adapters for Grok, ChatGPT, Claude, and Gemini
- Keyboard shortcuts for navigation and folding (Alt+J / Alt+K / Alt+[ / Alt+] / Alt+O)
- Persist outline open/closed state, with a reopen button

### Enhanced (Phase 3)
- Theming system aligned with OCS visual language, beyond the type colours
- Support for nested or multi-level sections
- Export structured message (Markdown / plain text with section markers)
- Copy section or full message with preserved structure
- Optional “OCS mode” overlay that re-renders the message in a cleaner Space layout
- Per-site custom CSS injection points

### Future / Beyond
- AI-assisted section summarization or extraction
- Annotation / bookmarking of specific sections
- Cross-tab or cross-session section index
- Integration with OCS tools or external workflows (export to Notion, Drive, etc.)
- Support for other structured formats (headings, code blocks, custom delimiters)
- Accessibility improvements (ARIA, high-contrast, screen-reader friendly outlines)

## 4. Technical Architecture (High-Level)

- **manifest.json** (Manifest V3)
  - content_scripts with matches for target domains
  - action (popup)
  - storage permission
  - host permissions
- **Content scripts**
  - Shared parser (U+2AFB headers, known-type filter, extension namespaces)
  - Site adapters (selectors, innermost match)
  - Highlighter + collapse + outline panel
- **Popup**
  - Enable, outline, fold-by-default, legacy normalisation, unknown types, site toggles
- **Background service worker**
  - Seeds default settings without clobbering existing ones
- **Styling**
  - Prefixed classes. Turning display off hides chrome without deleting host text

## 5. Phased Roadmap

| Phase | Focus                          | Key Deliverables                          | Status     |
|-------|--------------------------------|-------------------------------------------|------------|
| 1     | MVP Highlighter + Outline      | Manifest scaffold, parser, type-aware highlighting, outline panel | Done (v0.1.4.1) |
| 2     | Parser + Navigation polish     | Collapse/expand, site adapters, settings persistence | Done (v0.2.0) |
| 3     | Polish & Multi-site            | Theming depth, export, overlay | Next |
| 4     | Advanced Features              | Extensibility, integrations | Later |

## 6. Non-Functional Requirements

- Minimal performance impact (MutationObserver + throttled parsing, skip if the message stamp is unchanged)
- No interference with host page functionality (composer is excluded; shortcuts require Alt)
- Clear visual distinction without breaking existing chat styles
- Easy to extend with new site adapters
- User control (opt-in, per-site, easy disable)

## 7. Decisions (resolved in v0.2.0)

- Headers use a left bar and type colour. Unknown types stay dim and are omitted from the outline unless asked for.
- Injected UI does not use Shadow DOM, so type colour can inherit host text colour. Prefixed classes limit collisions.
- First adapters are Grok and ChatGPT, with Claude and Gemini on the same table.
- Preferences stay in `chrome.storage.local` (not sync).
- Character policy follows canon: only U+2AFB opens a section. U+00D7 and U+2A3B are ignored unless the user turns on normalisation. A space after the marker is not a header. A prose cross such as `5 × 3` is not a header.

## 8. Next Immediate Actions

1. Deeper theming aligned with the OCS visual language (still type-coloured, but with a shared theme token set).
2. Export a structured message, and copy one section with its marker intact.
3. Optional overlay that re-renders the message when in-place collapse fights the host DOM.
4. Nested sections, only if real messages need them.
5. Notes from live Grok and ChatGPT sessions: adjust selectors if a host DOM moves.

---

*This roadmap is living. Update as implementation reveals constraints or new opportunities.*
