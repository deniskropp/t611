document.getElementById('enabled').addEventListener('change', (e) => {
  chrome.storage.local.set({ enabled: e.target.checked });
});

chrome.storage.local.get(['enabled'], (result) => {
  document.getElementById('enabled').checked = result.enabled !== false;
});
