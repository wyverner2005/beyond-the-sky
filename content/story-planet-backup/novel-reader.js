const state = {
  view: 'cover', // 'cover' | 'reader'
  chapterIndex: 0,
  bookmark: null,
  position: null,
  readChapters: new Set(),
  prefs: {
    fontSize: 19,
    fontFamily: 'serif',
    theme: 'oled',
    lineHeight: 1.98
  },
  sidebarOpenDesktop: true,
  tocFilter: ''
};

// Safe localStorage helpers
function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignore storage quota or sandbox restrictions gracefully
  }
}

// DOM refs
const elSidebar = document.getElementById('sidebar');
const elBackdrop = document.getElementById('sidebar-backdrop');
const elMain = document.getElementById('main-area');
const elCoverView = document.getElementById('cover-view');
const elReaderView = document.getElementById('reader-view');
const elChapterBody = document.getElementById('ch-body');
const elTopbarSub = document.getElementById('topbar-sub');
const coverByline = elTopbarSub.textContent;
const elProgressBar = document.getElementById('reading-progress-bar');
const elTocList = document.getElementById('toc-list');
const elTocSearch = document.getElementById('toc-search');
const elToast = document.getElementById('toast');
const elSettingsPop = document.getElementById('settings-popover');
const elLightbox = document.getElementById('lightbox');
const elLightboxImg = document.getElementById('lightbox-img');
const elLightboxCap = document.getElementById('lightbox-caption');
const elPositionResume = document.getElementById('btn-position-resume');
const positionKey = STORAGE_KEYS.bookmark + ':reading-position:v1';
const readingAnchor = 96;
let positionTimer;
let visibleParagraphMark = null;

let toastTimer = null;
function showToast(msg) {
  elToast.textContent = msg;
  elToast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elToast.classList.remove('show'), 2600);
}

function formatTimeShort(ts) {
  if (!ts) return '';
  const d = new Date(ts);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${mm}/${dd} ${hh}:${mi}`;
}

function isMobile() {
  return window.innerWidth <= 900;
}

function closeMobileSidebar() {
  elSidebar.classList.remove('mobile-open');
  elBackdrop.classList.remove('visible');
}

function toggleSidebar() {
  if (isMobile()) {
    const opening = !elSidebar.classList.contains('mobile-open');
    elSidebar.classList.toggle('mobile-open', opening);
    elBackdrop.classList.toggle('visible', opening);
  } else {
    state.sidebarOpenDesktop = !state.sidebarOpenDesktop;
    elSidebar.classList.toggle('collapsed', !state.sidebarOpenDesktop);
    elMain.classList.toggle('full-width', !state.sidebarOpenDesktop);
  }
}

function applyPrefs() {
  document.documentElement.style.setProperty('--reader-size', state.prefs.fontSize + 'px');
  document.getElementById('font-size-val').textContent = state.prefs.fontSize + 'px';
  const ff = state.prefs.fontFamily === 'sans'
    ? "'Noto Sans TC', 'Inter', sans-serif"
    : "'Noto Serif TC', 'Songti TC', 'PMingLiU', serif";
  document.documentElement.style.setProperty('--font-reader', ff);
  document.body.dataset.theme = state.prefs.theme;
  document.documentElement.style.setProperty('--reader-line', state.prefs.lineHeight);
  document.querySelectorAll('[data-line-height]').forEach(button => {
    button.classList.toggle('active', Number(button.dataset.lineHeight) === state.prefs.lineHeight);
  });

  document.querySelectorAll('[data-font]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.font === state.prefs.fontFamily);
  });
  document.querySelectorAll('[data-theme-opt]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeOpt === state.prefs.theme);
  });
  saveStorage(STORAGE_KEYS.prefs, state.prefs);
}

function updateBookmarkUI() {
  const bm = state.bookmark;
  const sbCard = document.getElementById('sidebar-bookmark-card');
  const btnCoverResume = document.getElementById('btn-cover-resume');
  const btnTopJump = document.getElementById('btn-jump-bookmark');

  if (bm && BOOK_DATA.chapters[bm.chapterIndex]) {
    const ch = BOOK_DATA.chapters[bm.chapterIndex];
    sbCard.style.display = 'block';
    document.getElementById('sb-bm-title').textContent = ch.title;
    document.getElementById('sb-bm-time').textContent = formatTimeShort(bm.timestamp);
    document.getElementById('sb-bm-snippet').textContent =
      `第 ${bm.paraIndex + 1} 段 · ${bm.snippet || ''}`;

    btnCoverResume.style.display = 'inline-flex';
    btnCoverResume.textContent = `🔖 繼續閱讀：${ch.title.replace(/^第[一二三四五六七八九十]+卷\s*/, '')}`;
    btnTopJump.title = `跳轉到：${ch.title}（第 ${bm.paraIndex + 1} 段）`;
  } else {
    sbCard.style.display = 'none';
    btnCoverResume.style.display = 'none';
  }
  document.getElementById('stat-read-count').textContent = state.readChapters.size;
}

function renderTOC() {
  const filter = state.tocFilter.trim().toLowerCase();
  elTocList.innerHTML = '';

  // Cover link
  const coverBtn = document.createElement('button');
  coverBtn.className = 'toc-cover-btn' + (state.view === 'cover' ? ' active' : '');
  coverBtn.innerHTML = '<span>✦</span><span>書本封面與插畫導覽</span>';
  coverBtn.addEventListener('click', () => {
    showCover();
    if (isMobile()) closeMobileSidebar();
  });
  elTocList.appendChild(coverBtn);

  // Group chapters by volume
  const groups = [];
  const groupMap = new Map();
  BOOK_DATA.chapters.forEach(ch => {
    if (filter && !ch.title.toLowerCase().includes(filter) && !ch.volume.toLowerCase().includes(filter)) {
      return;
    }
    if (!groupMap.has(ch.volume)) {
      const g = { volume: ch.volume, items: [] };
      groupMap.set(ch.volume, g);
      groups.push(g);
    }
    groupMap.get(ch.volume).items.push(ch);
  });

  groups.forEach(g => {
    const wrap = document.createElement('div');
    wrap.className = 'toc-vol-group';

    const header = document.createElement('div');
    header.className = 'toc-vol-header';
    header.innerHTML = `<span>${g.volume}</span><span>${g.items.length} 章</span>`;
    wrap.appendChild(header);

    g.items.forEach(ch => {
      const btn = document.createElement('button');
      const isCurrent = state.view === 'reader' && state.chapterIndex === ch.index;
      const isBookmarked = state.bookmark && state.bookmark.chapterIndex === ch.index;
      const isRead = state.readChapters.has(ch.index);
      const hasArt = Boolean(CHAPTER_ILLUSTRATIONS[ch.index]);

      btn.className = 'toc-item' + (isCurrent ? ' active' : '');
      const shortTitle = ch.title.replace(/^第[一二三四五六七八九十]+卷[\s　]+/, '');

      let badges = '';
      if (isBookmarked) badges += '<span class="toc-badge-bm" title="上次讀到這裡">🔖</span>';
      if (hasArt) badges += '<span class="toc-badge-art" title="本章含專屬插圖">✦</span>';
      if (isRead && !isBookmarked) badges += '<span class="toc-badge-read" title="已閱讀"></span>';

      btn.innerHTML = `<span class="toc-item-name">${shortTitle}</span><span class="toc-badges">${badges}</span>`;
      btn.addEventListener('click', () => {
        openChapter(ch.index, null);
        if (isMobile()) closeMobileSidebar();
      });
      wrap.appendChild(btn);
    });

    elTocList.appendChild(wrap);
  });
}

function renderChapterPicker() {
  const picker = document.getElementById('cover-chapters');
  let group;
  let previousVolume;
  BOOK_DATA.chapters.forEach(chapter => {
    if (previousVolume !== chapter.volume) {
      group = document.createElement('details');
      group.open = !previousVolume;
      const label = document.createElement('summary');
      label.textContent = chapter.volume;
      group.append(label);
      picker.append(group);
      previousVolume = chapter.volume;
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'toc-item';
    button.textContent = chapter.title;
    button.addEventListener('click', () => openChapter(chapter.index, null));
    group.append(button);
  });
}

function renderGallery() {
  const gallery = document.querySelector('.illustrations');
  gallery.addEventListener('toggle', () => {
    const grid = document.getElementById('gallery-grid');
    if (!gallery.open || grid.childElementCount) return;
    Object.entries(CHAPTER_ILLUSTRATIONS).forEach(([index, item]) => {
      const card = document.createElement('div');
      card.className = 'gallery-card';
      const picture = document.createElement('button');
      picture.type = 'button';
      picture.className = 'gallery-picture';
      picture.setAttribute('aria-label', '放大插畫：' + item.title);
      const img = document.createElement('img');
      img.src = IMAGES[item.imgKey];
      img.alt = item.title;
      img.loading = 'lazy';
      picture.append(img);
      picture.addEventListener('click', () => openLightbox(img.src, item.title));
      const read = document.createElement('button');
      read.type = 'button';
      read.className = 'gallery-card-title gallery-read';
      read.textContent = item.title;
      read.addEventListener('click', () => openChapter(Number(index), null));
      card.append(picture, read);
      grid.append(card);
    });
  });
}

function showCover() {
  rememberReadingPosition();
  hideParagraphMark();
  state.view = 'cover';
  saveStorage(positionKey, { view: 'cover', position: state.position });
  if (state.position && elPositionResume) elPositionResume.hidden = false;
  document.body.dataset.view = 'cover';
  closeMobileSidebar();
  elCoverView.style.display = 'block';
  elReaderView.style.display = 'none';
  elTopbarSub.textContent = coverByline;
  elProgressBar.style.width = '0%';
  window.scrollTo({ top: 0, behavior: 'instant' });
  renderTOC();
  updateBookmarkUI();
}

function openChapter(index, targetParaIndex, offset = null) {
  if (index < 0 || index >= BOOK_DATA.chapters.length) return;
  state.view = 'reader';
  document.body.dataset.view = 'reader';
  closeMobileSidebar();
  state.chapterIndex = index;
  state.readChapters.add(index);
  saveStorage(STORAGE_KEYS.readSet, Array.from(state.readChapters));

  const ch = BOOK_DATA.chapters[index];
  elCoverView.style.display = 'none';
  elReaderView.style.display = 'block';
  elTopbarSub.textContent = ch.title;

  document.getElementById('ch-vol-badge').textContent = ch.volume;
  document.getElementById('ch-title').textContent = ch.title;
  document.getElementById('ch-char-count').textContent = `約 ${ch.char_count.toLocaleString()} 字`;
  const mins = Math.max(1, Math.round(ch.char_count / 550));
  document.getElementById('ch-read-time').textContent = `預計閱讀 ${mins} 分鐘`;
  document.getElementById('ch-progress-label').textContent = `全書第 ${index + 1} / ${BOOK_DATA.chapters.length} 章`;

  // Body paragraphs
  hideParagraphMark();
  const bodyEl = elChapterBody;
  bodyEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  const bmHere = state.bookmark && state.bookmark.chapterIndex === index ? state.bookmark.paraIndex : -1;

  ch.paragraphs.forEach((text, pIdx) => {
    const wrap = document.createElement('div');
    wrap.className = 'para-wrap' + (pIdx === bmHere ? ' is-bookmarked' : '');
    wrap.dataset.pidx = String(pIdx);

    if (pIdx === bmHere) {
      const tag = document.createElement('div');
      tag.className = 'para-bm-tag';
      tag.textContent = `🔖 上次讀到這裡（${formatTimeShort(state.bookmark.timestamp)}）`;
      wrap.appendChild(tag);
    }

    if (ch.blocks) {
      const content = document.createElement('div');
      content.className = 'guide-block';
      content.innerHTML = ch.blocks[pIdx];
      wrap.appendChild(content);
    } else {
      const p = document.createElement('p');
      p.textContent = text;
      wrap.appendChild(p);
    }

    const bmBtn = document.createElement('button');
    bmBtn.className = 'para-bm-trigger';
    bmBtn.type = 'button';
    bmBtn.hidden = true;
    bmBtn.textContent = pIdx === bmHere ? '已標記' : '讀到這裡';
    bmBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      hideParagraphMark();
      saveBookmark(index, pIdx);
    });
    wrap.appendChild(bmBtn);

    frag.appendChild(wrap);
  });
  bodyEl.appendChild(frag);
  bodyEl.dispatchEvent(new CustomEvent('reader:chapter-rendered', { detail: { index, targetParaIndex } }));

  // Prev / Next buttons
  const btnPrev = document.getElementById('btn-prev-ch');
  const btnNext = document.getElementById('btn-next-ch');
  btnPrev.disabled = index === 0;
  btnNext.disabled = index === BOOK_DATA.chapters.length - 1;

  renderTOC();
  updateBookmarkUI();

  const paragraph = bodyEl.children[targetParaIndex ?? -1];
  let top = 0;
  if (paragraph) {
    const rect = paragraph.getBoundingClientRect();
    top = rect.top + window.scrollY - readingAnchor + rect.height * (offset ?? 0);
    if (offset === null) paragraph.classList.add('pulse-highlight');
  }
  window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  updateScrollProgress();
  rememberReadingPosition();
}

function detectCurrentVisibleParagraph() {
  const paragraphs = document.getElementById('ch-body').children;
  let first = 0;
  let last = paragraphs.length - 1;
  while (first < last) {
    const middle = Math.floor((first + last) / 2);
    if (paragraphs[middle].getBoundingClientRect().bottom < readingAnchor) first = middle + 1;
    else last = middle;
  }
  return first;
}

function rememberReadingPosition() {
  clearTimeout(positionTimer);
  if (state.view !== 'reader') return;
  const paragraphs = document.getElementById('ch-body').children;
  const paraIndex = window.scrollY > 0 && paragraphs.length ? detectCurrentVisibleParagraph() : -1;
  const rect = paragraphs[paraIndex]?.getBoundingClientRect();
  const offset = rect?.height ? Math.max(0, Math.min(1, (readingAnchor - rect.top) / rect.height)) : 0;
  const position = { chapterIndex: state.chapterIndex, paraIndex, offset };
  state.position = position;
  saveStorage(positionKey, { view: 'reader', position });
}

function resumeReadingPosition() {
  const { chapterIndex, paraIndex, offset } = state.position;
  openChapter(chapterIndex, paraIndex, offset);
}

function saveBookmark(chapterIndex, paraIndex) {
  const ch = BOOK_DATA.chapters[chapterIndex];
  if (!ch) return;
  const safeIdx = Math.max(0, Math.min(paraIndex, ch.paragraphs.length - 1));
  const snippet = (ch.paragraphs[safeIdx] || '').slice(0, 26);
  state.bookmark = {
    chapterIndex,
    paraIndex: safeIdx,
    timestamp: Date.now(),
    snippet
  };
  saveStorage(STORAGE_KEYS.bookmark, state.bookmark);
  updateBookmarkUI();
  renderTOC();

  // Refresh paragraph highlight in current view
  if (state.view === 'reader' && state.chapterIndex === chapterIndex) {
    document.querySelectorAll('#ch-body .para-wrap').forEach(el => {
      const idx = Number(el.dataset.pidx);
      const isMatch = idx === safeIdx;
      el.classList.toggle('is-bookmarked', isMatch);
      const existingTag = el.querySelector('.para-bm-tag');
      if (existingTag) existingTag.remove();
      const btn = el.querySelector('.para-bm-trigger');
      if (btn) btn.textContent = isMatch ? '已標記' : '讀到這裡';

      if (isMatch) {
        const tag = document.createElement('div');
        tag.className = 'para-bm-tag';
        tag.textContent = `🔖 上次讀到這裡（${formatTimeShort(state.bookmark.timestamp)}）`;
        el.insertBefore(tag, el.firstChild);
        el.classList.remove('pulse-highlight');
        void el.offsetWidth;
        el.classList.add('pulse-highlight');
      }
    });
  }

  showToast(`已紀錄閱讀位置：${ch.title}（第 ${safeIdx + 1} 段）`);
}

function jumpToBookmark() {
  if (!state.bookmark || !BOOK_DATA.chapters[state.bookmark.chapterIndex]) {
    showToast('尚未設定閱讀書籤，請先進入章節，在上方工具列標記進度');
    return;
  }
  openChapter(state.bookmark.chapterIndex, state.bookmark.paraIndex);
  showToast(`已回到上次閱讀位置：第 ${state.bookmark.paraIndex + 1} 段`);
}

function updateScrollProgress() {
  if (state.view !== 'reader') {
    elProgressBar.style.width = '0%';
    return;
  }
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
  elProgressBar.style.width = pct.toFixed(1) + '%';
}

function openLightbox(src, caption) {
  elLightboxImg.src = src;
  elLightboxCap.textContent = caption || '';
  elLightbox.classList.add('open');
}

// Event bindings
document.getElementById('btn-toggle-toc').addEventListener('click', toggleSidebar);
elBackdrop.addEventListener('click', closeMobileSidebar);
document.getElementById('btn-go-cover').addEventListener('click', showCover);
document.getElementById('btn-start-reading').addEventListener('click', () => openChapter(0, null));
document.getElementById('btn-cover-resume').addEventListener('click', jumpToBookmark);
elPositionResume?.addEventListener('click', resumeReadingPosition);
document.getElementById('btn-jump-bookmark').addEventListener('click', jumpToBookmark);

const sbCard = document.getElementById('sidebar-bookmark-card');
sbCard.addEventListener('click', () => {
  jumpToBookmark();
  if (isMobile()) closeMobileSidebar();
});
sbCard.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    jumpToBookmark();
  }
});

function hideParagraphMark() {
  if (visibleParagraphMark) visibleParagraphMark.hidden = true;
  visibleParagraphMark = null;
}

document.addEventListener('click', event => {
  if (state.view !== 'reader') return;
  const paragraph = event.target.closest('#ch-body .para-wrap');
  if (!paragraph) {
    hideParagraphMark();
    return;
  }
  if (event.target.closest('a, button, input, label, select, textarea, summary') ||
      window.getSelection()?.isCollapsed === false) return;

  const mark = paragraph.querySelector('.para-bm-trigger');
  const shouldShow = mark !== visibleParagraphMark;
  hideParagraphMark();
  if (shouldShow) {
    mark.hidden = false;
    visibleParagraphMark = mark;
  }
});

document.getElementById('btn-mark-position').addEventListener('click', () => {
  const pIdx = detectCurrentVisibleParagraph();
  saveBookmark(state.chapterIndex, pIdx);
});

document.getElementById('btn-footer-mark').addEventListener('click', () => {
  const ch = BOOK_DATA.chapters[state.chapterIndex];
  if (ch) saveBookmark(state.chapterIndex, Math.max(0, ch.paragraphs.length - 1));
});

document.getElementById('btn-go-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('btn-prev-ch').addEventListener('click', () => openChapter(state.chapterIndex - 1, null));
document.getElementById('btn-next-ch').addEventListener('click', () => openChapter(state.chapterIndex + 1, null));

elTocSearch.addEventListener('input', (e) => {
  state.tocFilter = e.target.value;
  renderTOC();
});

// Settings popover
document.getElementById('btn-settings').addEventListener('click', (e) => {
  e.stopPropagation();
  elSettingsPop.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!elSettingsPop.contains(e.target) && e.target.id !== 'btn-settings') {
    elSettingsPop.classList.remove('open');
  }
});

document.getElementById('btn-font-dec').addEventListener('click', () => {
  state.prefs.fontSize = Math.max(15, state.prefs.fontSize - 1);
  applyPrefs();
});
document.getElementById('btn-font-reset').addEventListener('click', () => {
  state.prefs.fontSize = 19;
  applyPrefs();
});
document.getElementById('btn-font-inc').addEventListener('click', () => {
  state.prefs.fontSize = Math.min(26, state.prefs.fontSize + 1);
  applyPrefs();
});

document.querySelectorAll('[data-font]').forEach(btn => {
  btn.addEventListener('click', () => {
    state.prefs.fontFamily = btn.dataset.font;
    applyPrefs();
  });
});

document.querySelectorAll('[data-theme-opt]').forEach(btn => {
  btn.addEventListener('click', () => {
    state.prefs.theme = btn.dataset.themeOpt;
    applyPrefs();
  });
});

document.querySelectorAll('[data-line-height]').forEach(button => {
  button.addEventListener('click', () => {
    state.prefs.lineHeight = Number(button.dataset.lineHeight);
    applyPrefs();
  });
});
document.getElementById('btn-choose-chapter').addEventListener('click', () => {
  document.getElementById('chapter-picker-title').focus();
});

// Lightbox triggers
document.getElementById('cover-art-wrap').addEventListener('click', () => {
  openLightbox(IMAGES.cover, BOOK_DATA.title + ' 封面插畫');
});
elLightbox.addEventListener('click', () => elLightbox.classList.remove('open'));

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    hideParagraphMark();
    elLightbox.classList.remove('open');
    elSettingsPop.classList.remove('open');
    return;
  }
  if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
  if (state.view === 'reader') {
    if (e.key === 'ArrowLeft' && state.chapterIndex > 0) {
      openChapter(state.chapterIndex - 1, null);
    } else if (e.key === 'ArrowRight' && state.chapterIndex < BOOK_DATA.chapters.length - 1) {
      openChapter(state.chapterIndex + 1, null);
    }
  }
});

window.history.scrollRestoration = 'manual';
window.addEventListener('scroll', () => {
  updateScrollProgress();
  if (state.view !== 'reader') return;
  clearTimeout(positionTimer);
  positionTimer = setTimeout(rememberReadingPosition, 180);
}, { passive: true });
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') rememberReadingPosition();
});
window.addEventListener('pagehide', rememberReadingPosition);

// Initialize App
function init() {
  const savedPrefs = loadStorage(STORAGE_KEYS.prefs, null);
  if (savedPrefs) {
    Object.assign(state.prefs, savedPrefs);
    state.prefs.theme = ['ink', 'theme-warm'].includes(savedPrefs.theme) ? 'ink' : 'oled';
    if (state.prefs.lineHeight === 1.95) state.prefs.lineHeight = 1.98;
  }
  const savedBm = loadStorage(STORAGE_KEYS.bookmark, null);
  if (savedBm) {
    const chapterIndex = savedBm.chapterIndex ?? savedBm.chapterIdx;
    const paraIndex = savedBm.paraIndex ?? savedBm.paraIdx;
    const chapter = BOOK_DATA.chapters[chapterIndex];
    if (chapter && Number.isInteger(paraIndex) && paraIndex >= 0 && paraIndex < chapter.paragraphs.length) {
      state.bookmark = {
        chapterIndex, paraIndex,
        timestamp: savedBm.timestamp ?? savedBm.updatedAt,
        snippet: (chapter.paragraphs[paraIndex] || '').slice(0, 26)
      };
    }
  }
  if (IMAGES.cast) document.getElementById('cast-portrait').src = IMAGES.cast;
  const savedRead = loadStorage(STORAGE_KEYS.readSet, []);
  if (Array.isArray(savedRead)) state.readChapters = new Set(savedRead);

  document.getElementById('cover-img').src = IMAGES.cover;
  document.getElementById('stat-chapters').textContent = BOOK_DATA.chapters.length;
  document.getElementById('stat-chars').textContent = (BOOK_DATA.total_chars / 10000).toFixed(1) + ' 萬';

  applyPrefs();
  renderChapterPicker();
  renderGallery();
  renderTOC();
  updateBookmarkUI();
  const saved = loadStorage(positionKey, null);
  const position = saved?.position;
  const chapter = BOOK_DATA.chapters[position?.chapterIndex];
  if (chapter && Number.isInteger(position.paraIndex) && position.paraIndex >= -1 &&
      position.paraIndex < chapter.paragraphs.length && position.offset >= 0 && position.offset <= 1) {
    state.position = position;
    if (elPositionResume) elPositionResume.hidden = false;
    if (saved.view === 'reader') resumeReadingPosition();
  }
}

init();
