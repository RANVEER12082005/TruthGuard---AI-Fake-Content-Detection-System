chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'truthguard-detect',
    title: '🛡️ Check with TruthGuard',
    contexts: ['selection'],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'truthguard-detect') {
    chrome.storage.local.set({
      selectedText: info.selectionText
    });
    chrome.action.openPopup();
  }
});