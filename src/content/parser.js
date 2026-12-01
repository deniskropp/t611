/**
 * OCS Space-format parser
 * Detects lines beginning with ×, extracts type/subtype/id.
 * Meta-iteration 4.1 · known-type filter to reduce prose false positives
 */

const KNOWN_TYPES = new Set([
  'display', 'cmd', 'data', 'context', 'flow', 'protocol',
  'tas', 'ptas', 'obj', 'state', 'query', 'spec',
  'visual', 'header', 'end', 'mode', 'lang'
]);

function parseOcsSections(text) {
  if (!text || typeof text !== 'string') return [];

  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const sections = [];
  let current = null;

  // ×[whitespace]type[/subtype][:id]
  const headerRe = /^\u00d7\s*([a-zA-Z0-9_-]+)(?:\/([a-zA-Z0-9_-]+))?(?::\s*([^\n]*))?$/;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trimEnd();

    if (trimmed.startsWith('×')) {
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
  if (!header || !header.startsWith('×')) return 'unknown';
  const m = header.match(/^\u00d7\s*([a-zA-Z0-9_-]+)/);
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
