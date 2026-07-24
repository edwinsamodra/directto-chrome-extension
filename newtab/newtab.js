const DEFAULT_URL = 'https://app.raindrop.io/';

document.addEventListener('DOMContentLoaded', () => {
  const iframe = document.getElementById('targetFrame');
  
  chrome.storage.sync.get(['targetUrl'], (data) => {
    iframe.src = data.targetUrl || DEFAULT_URL;
  });
});
