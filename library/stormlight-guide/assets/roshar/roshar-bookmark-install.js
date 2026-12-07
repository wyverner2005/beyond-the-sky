const copy = document.getElementById('copy');
const bookmark = document.getElementById('bookmark');
const status = document.getElementById('copy-status');
const manual = document.getElementById('manual-copy');
const code = document.getElementById('bookmark-code');

fetch('assets/roshar/roshar-hant-bookmark.js')
  .then(response => {
    if (!response.ok) throw new Error('Bookmark is unavailable');
    return response.text();
  })
  .then(script => {
    const address = 'javascript:' + encodeURIComponent(script);
    bookmark.href = address;
    bookmark.removeAttribute('aria-disabled');
    bookmark.addEventListener('click', event => {
      event.preventDefault();
      status.textContent = '請把「羅沙繁中」拖曳到書籤列，或使用複製按鈕。';
    });

    copy.disabled = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address);
        status.textContent = '已複製。請貼到書籤的網址欄位。';
      } catch {
        manual.hidden = false;
        code.value = address;
        code.focus();
        code.select();
        status.textContent = '請複製下方選取的書籤網址。';
      }
    });
  })
  .catch(() => {
    status.textContent = '書籤載入失敗，請重新整理本頁。';
  });
