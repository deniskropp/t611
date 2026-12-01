# OCS/Display Chrome Extension — Feature Roadmap

**Project:** t611 — OCS Chrome Display  
**Version:** 0.1 (Roadmap)  
**Date:** 2026-12-01  
**Status:** Draft — aligned to current scaffold (v0.1.4.1)

## 1. Purpose

A Manifest V3 browser extension that detects structured chat messages across multiple AI platforms, highlights OCS Space-format section headers (lines beginning with `×`), and progressively enables richer visual rendering, navigation, and interaction with OCS-structured content.

Primary value: make long, multi-section OCS responses (and any similarly structured AI output) easier to scan, navigate, and work with inside existing chat UIs.

## 2. Target Platforms (Initial)

- Grok / xAI chat interfaces (`grok.com`)
- ChatGPT (`chatgpt.com`)
- Claude (`claude.ai`)
- Gemini (`gemini.google.com`)
- Additional platforms via configuration (content-script matches + site-specific adapters)

Approach: content scripts with a shared core parser + thin site adapters for DOM selectors and message containers.

## 3. Feature Tiers

### MVP (Phase 1) — largely implemented
- Detect chat message containers on supported sites
- Parse message text for lines starting with `×` (section headers)
- Visually highlight section headers (type-aware CSS classes)
- Floating outline panel with click-to-jump (type-coloured)
- Basic on/off toggle via extension popup + chrome.storage
- Manifest V3 content-script injection on major chat domains
- Known-type filter to reduce prose false positives
- Debounced MutationObserver for dynamic chats

### Core (Phase 2)
- Full section parser (header + body extraction) — partial
- Collapse/expand individual sections
- Persistent user settings (highlight style, colors, enabled sites)
- Site-specific adapters for reliable message detection
- Keyboard shortcuts for navigation
- Persist outline open/closed state

### Enhanced (Phase 3)
- Theming system aligned with OCS visual language
- Support for nested or multi-level sections
- Export structured message (Markdown / plain text with section markers)
- Copy section or full message with preserved structure
- Optional “OCS mode” overlay that re-renders the message in a cleaner Space layout
- Per-site enable/disable and custom CSS injection points

### Future / Beyond
- AI-assisted section summarization or extraction
- Annotation / bookmarking of specific sections
- Cross-tab or cross-session section index
- Integration with OCS tools or external workflows (export to Notion, Drive, etc.)
- Support for other structured formats (headings, code blocks, custom delimiters)
- Accessibility improvements (ARIA, high-contrast, screen-reader friendly outlines)

## 4. Technical Architecture (High-Level)

- **manifest.json** (Manifest V3) — present
  - content_scripts with matches for target domains
  - action (popup)
  - storage permission
  - host permissions
- **Content scripts** — present
  - Shared parser module (detects `×` headers, builds section tree, known-type filter)
  - Site adapters (selectors for message containers, mutation observers) — to refine
  - Highlighter + UI injector + outline panel
- **Popup / Options page** — popup present
  - Enable/disable, style preferences, site toggles
- **Background service worker** — minimal present
  - Lightweight coordination, storage sync
- **Styling** — present
  - Isolated CSS (prefixed classes) to avoid host-page conflicts

## 5. Phased Roadmap

| Phase | Focus                          | Key Deliverables                          | Status     |
|-------|--------------------------------|-------------------------------------------|------------|
| 1     | MVP Highlighter + Outline      | Manifest scaffold, parser, type-aware highlighting, outline panel | Done (v0.1.4.1) |
| 2     | Parser + Navigation polish     | Collapse/expand, site adapters, settings persistence | Next       |
| 3     | Polish & Multi-site            | Adapters for 3–4 platforms, theming, export     | Follow-up  |
| 4     | Advanced Features              | Overlay rendering, extensibility, integrations | Later      |

## 6. Non-Functional Requirements

- Minimal performance impact (MutationObserver + throttled parsing)
- No interference with host page functionality
- Clear visual distinction without breaking existing chat styles
- Easy to extend with new site adapters
- User control (opt-in, per-site, easy disable)

## 7. Open Decisions

- Exact visual treatment of highlighted headers (color, border, icon) — partial (type colours exist)
- Whether to use Shadow DOM for injected UI
- Scope of first site adapters (recommend starting with Grok + ChatGPT)
- Storage of user preferences (chrome.storage.sync vs local) — currently local
- Character normalisation (`×` vs `×` variants) for maximum robustness

## 8. Next Immediate Actions

1. Align parser `KNOWN_TYPES` and regex with current OCS canon (t333 / t492).
2. Add first dedicated site adapter (Grok or ChatGPT) for more reliable message container detection.
3. Implement collapse/expand for individual sections.
4. Expand header styles for full type-aware visual treatment.
5. Load-test unpacked on live Grok/ChatGPT sessions and iterate.

---

*This roadmap is living. Update as implementation reveals constraints or new opportunities.*
