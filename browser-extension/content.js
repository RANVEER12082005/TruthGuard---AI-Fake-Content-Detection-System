chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getPageText') {
    const bodyText = document.body.innerText
      .replace(/\s+/g, ' ')
      .trim()
      .substring(0, 500);
    sendResponse({ text: bodyText });
  }
  return true;
});