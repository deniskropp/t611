// Minimal background service worker
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ enabled: true });
  console.log('[OCS/Display] Installed');
});
