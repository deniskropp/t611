/**
 * Main content script
 * Observes chat messages and applies OCS highlighting + floating outline panel.
 * Respects chrome.storage enabled flag.
 * Meta-iteration 3 · outline panel
 */

(function () {
  let enabled = true;
  let outlinePanel = null;

  function isEnabled() {
    return enabled;
  }

  function ensureOutlinePanel() {
    if (outlinePanel) return outlinePanel;

    outlinePanel = document.createElement('div');
    outlinePanel.id = 'ocs-outline-panel';
    outlinePanel.innerHTML = `
      <div class="ocs-outline-header">
        <span>⫻ Outline</span>
        <button class="ocs-outline-close" title="Hide">×</button>
      </div>
      <div class="ocs-outline-list"></div>
    `;
    document.body.appendChild(outlinePanel);

    outlinePanel.querySelector('.ocs-outline-close').addEventListener('click', () => {
      outlinePanel.classList.add('ocs-outline-hidden');
    });

    return outlinePanel;
  }

  function updateOutline() {
    if (!isEnabled()) {
      if (outlinePanel) outlinePanel.classList.add('ocs-outline-hidden');
      return;
    }

    const headers = document.querySelectorAll('.ocs-section-header');
    if (headers.length === 0) {
      if (outlinePanel) outlinePanel.classList.add('ocs-outline-hidden');
      return;
    }

    const panel = ensureOutlinePanel();
    panel.classList.remove('ocs-outline-hidden');
    const list = panel.querySelector('.ocs-outline-list');
    list.innerHTML = '';

    headers.forEach((span, idx) => {
      const typeMatch = span.className.match(/ocs-type-(\w+)/);
      const type = typeMatch ? typeMatch[1] : 'unknown';
      // Skip pure prose false positives (unknown type)
      if (type === 'unknown') return;

      const text = span.textContent.replace(/^\u2afb/, '').trim().slice(0, 42);

      const item = document.createElement('div');
      item.className = `ocs-outline-item ocs-type-${type}`;
      item.innerHTML = `<span class="ocs-outline-type">${type}</span> <span class="ocs-outline-text">${text || '…'}</span>`;
      item.title = span.textContent;
      item.addEventListener('click', () => {
        span.scrollIntoView({ behavior: 'smooth', block: 'center' });
        span.style.outline = '2px solid #58a6ff';
        setTimeout(() => { span.style.outline = ''; }, 1200);
      });
      list.appendChild(item);
    });
  }

  function processMessages() {
    if (!isEnabled()) return;

    // Broad candidate set covering common AI chat UIs
    const candidates = document.querySelectorAll(
      '[data-message-author-role], .message, .chat-message, [class*="message"], [class*="Message"], article, .prose, [role="article"], .markdown, .response, [class*="response"], [class*="Response"]'
    );

    let processed = 0;
    candidates.forEach(el => {
      if (el.dataset.ocsProcessed) return;
      if (el.textContent && el.textContent.includes('\u2afb')) {
        window.ocsHighlighter?.highlightHeaders(el);
        el.dataset.ocsProcessed = 'true';
        processed++;
      }
    });

    // Fallback: if no candidates matched but ⫻ exists, highlight inside body
    if (processed === 0 && document.body && document.body.textContent.includes('\u2afb')) {
      window.ocsHighlighter?.highlightHeaders(document.body);
    }

    // Refresh outline after highlighting
    setTimeout(updateOutline, 50);
  }

  function loadEnabled() {
    chrome.storage.local.get(['enabled'], (result) => {
      enabled = result.enabled !== false;
      if (enabled) processMessages();
    });
  }

  // Initial load
  loadEnabled();

  // React to popup toggle
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && changes.enabled) {
      enabled = changes.enabled.newValue !== false;
      if (enabled) {
        // Clear previous marks so we reprocess
        document.querySelectorAll('[data-ocs-processed]').forEach(el => {
          delete el.dataset.ocsProcessed;
        });
        document.querySelectorAll('[data-ocs-highlighted]').forEach(el => {
          delete el.dataset.ocsHighlighted;
        });
        processMessages();
      } else if (outlinePanel) {
        outlinePanel.classList.add('ocs-outline-hidden');
      }
    }
  });

  // Observe dynamic chat updates (debounced)
  let timer = null;
  const observer = new MutationObserver(() => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(processMessages, 150);
  });
  observer.observe(document.body, { childList: true, subtree: true });

  console.log('[OCS/Display] Content script active · outline panel ready');
})();
