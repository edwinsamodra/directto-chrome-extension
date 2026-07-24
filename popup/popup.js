const DEFAULT_URL = 'https://app.raindrop.io/';

document.addEventListener('DOMContentLoaded', () => {
  const targetUrlInput = document.getElementById('targetUrl');
  const saveBtn = document.getElementById('saveBtn');
  const openBtn = document.getElementById('openBtn');
  const statusDiv = document.getElementById('status');

  // Load current settings
  chrome.storage.sync.get(['targetUrl'], (data) => {
    targetUrlInput.value = data.targetUrl || DEFAULT_URL;
  });

  // Save settings
  saveBtn.addEventListener('click', () => {
    let url = targetUrlInput.value.trim();
    if (url && !url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
      targetUrlInput.value = url;
    }

    chrome.storage.sync.set({
      targetUrl: url || DEFAULT_URL
    }, () => {
      statusDiv.textContent = 'Settings saved!';
      setTimeout(() => {
        statusDiv.textContent = '';
      }, 2000);
    });
  });

  // Open Target URL
  openBtn.addEventListener('click', () => {
    chrome.storage.sync.get(['targetUrl'], (data) => {
      const urlToOpen = data.targetUrl || DEFAULT_URL;
      chrome.tabs.create({ url: urlToOpen });
    });
  });
});
