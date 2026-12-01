/**
 * OCS Space-format parser
 * Detects lines beginning with ⫻ (U+2AFB), extracts type/subtype/id.
 * Aligned to t333 canon 2.3.0 · known-type filter
 */

const KNOWN_TYPES = new Set([
  'display', 'cmd', 'data', 'context', 'flow', 'protocol',
  'logic', 'query', 'team', 'rule', 'kicklang', 'spec', 'layer',
  'tas', 'ptas', 'obj', 'state', 'visual', 'header', 'end', 'mode', 'lang'
]);

function parseOcsSections(text) {
  if (!text || typeof text !== 'string') return [];

  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const sections = [];
  let current = null;

  // ⫻type[/subtype][:id]  — no leading whitespace (canon)
  const headerRe = /^\u2afb([a-zA-Z0-9_-]+)(?:\/([a-zA-Z0-9_-]+))?(?::\s*([^\n]*))?$/;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trimEnd();

    if (trimmed.startsWith('\u2afb')) {
      if (current) {
        current.body = current.bodyLines.join('\n').trimEnd();
        sections.push(current);
      }

      const m = trimmed.match(headerRe);
      if (m) {
        const type = (m[1] || '').toLowerCase();
        current = {
          type: KNOWN_TYPES.has(type) ? type : 'unknown',
          subtype: (m[2] || '').toLowerCase(),
          id: (m[3] || '').trim(),
          header: trimmed,
          bodyLines: [],
          lineStart: i + 1
        };
      } else {
        current = {
          type: 'unknown',
          subtype: '',
          id: '',
          header: trimmed,
          bodyLines: [],
          lineStart: i + 1
        };
      }
    } else if (current) {
      current.bodyLines.push(line);
    }
  }

  if (current) {
    current.body = current.bodyLines.join('\n').trimEnd();
    sections.push(current);
  }

  return sections;
}

function extractTypeFromHeader(header) {
  if (!header || !header.startsWith('\u2afb')) return 'unknown';
  const m = header.match(/^\u2afb([a-zA-Z0-9_-]+)/);
  if (!m) return 'unknown';
  const type = m[1].toLowerCase();
  return KNOWN_TYPES.has(type) ? type : 'unknown';
}

if (typeof window !== 'undefined') {
  window.ocsParser = {
    parseOcsSections,
    extractTypeFromHeader,
    KNOWN_TYPES
  };
}
