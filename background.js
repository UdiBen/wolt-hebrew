chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (!changeInfo.url) return;
  try {
    const url = new URL(changeInfo.url);
    if (url.hostname.endsWith("wolt.com") && url.pathname.startsWith("/en")) {
      url.pathname = "/he" + url.pathname.slice(3);
      chrome.tabs.update(tabId, { url: url.toString() });
    }
  } catch (e) {}
});
