/**
 * Highlighter for OCS section headers (type-aware)
 * Wraps lines/fragments beginning with ⫻ (U+2AFB) in a styled span with type-based class.
 * Aligned to t333 canon.
 * Meta-iteration 4 · skip outline panel to avoid self-highlight
 */

function highlightHeaders(root = document) {
  if (!root) return;

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const nodes = [];
  let node;
  while ((node = walker.nextNode())) {
    if (node.textContent && node.textContent.includes('\u2afb')) {
      // Skip any text inside the outline panel itself
      if (node.parentElement?.closest('#ocs-outline-panel')) continue;
      nodes.push(node);
    }
  }

nodes.forEach(textNode => {
    const parent = textNode.parentElement;
    if (!parent) return;
    // Skip if already inside a highlight or marked
    if (parent.classList?.contains('ocs-section-header') || parent.dataset.ocsHighlighted) return;

    const text = textNode.textContent;
    if (!text.includes('\u2afb')) return;

    // Split keeping the ⫻... fragments (up to newline or end)
    const parts = text.split(/(\u2afb[^\n]*)/g);
    if (parts.length < 2) return;

    const fragment = document.createDocumentFragment();
    let didHighlight = false;
    parts.forEach(part => {
      if (part.startsWith('\u2afb')) {
        const span = document.createElement('span');
        const type = window.ocsParser?.extractTypeFromHeader(part) || 'unknown';
        span.className = `ocs-section-header ocs-type-${type}`;
        span.textContent = part;
        span.title = `OCS · ${type}`;
        fragment.appendChild(span);
        didHighlight = true;
      } else if (part) {
        fragment.appendChild(document.createTextNode(part));
      }
    });

    if (didHighlight) {
      parent.replaceChild(fragment, textNode);
      parent.dataset.ocsHighlighted = 'true';
    }
  });
}

if (typeof window !== 'undefined') {
  window.ocsHighlighter = { highlightHeaders };
}
