document.addEventListener('DOMContentLoaded', () => {
  const iframe = document.getElementById('targetFrame');
  const setupContainer = document.getElementById('setupContainer');
  const urlInput = document.getElementById('urlInput');
  const saveBtn = document.getElementById('saveBtn');

  const loadUrl = (url) => {
    iframe.src = url;
    iframe.classList.add('active');
    setupContainer.classList.add('hidden');
  };

  chrome.storage.sync.get(['targetUrl'], (data) => {
    if (data.targetUrl) {
      loadUrl(data.targetUrl);
    } else {
      setupContainer.classList.remove('hidden');
      urlInput.focus();
    }
  });

  saveBtn.addEventListener('click', () => {
    let url = urlInput.value.trim();
    if (!url) return;

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }

    chrome.storage.sync.set({ targetUrl: url }, () => {
      loadUrl(url);
    });
  });

  // Allow pressing Enter key to submit
  urlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      saveBtn.click();
    }
  });
});
