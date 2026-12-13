(() => {
  'use strict';

  const DATA_URL = './data/links.json?v=20261213-webgame-nav';
  const categoryBar = document.getElementById('categoryBar');
  const contentStage = document.getElementById('contentStage');

  const state = {
    categories: [],
    items: [],
    activeCategoryId: null,
    viewMode: 'list',
  };

  function createIndicatorSvg(type) {
    const span = document.createElement('span');
    span.className = `cat-indicator cat-indicator--${type}`;
    span.setAttribute('aria-hidden', 'true');

    if (type === 'external') {
      span.innerHTML =
        '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M6 3.5h6.5V10"/><path d="M12.2 3.8L4.5 11.5"/></svg>';
    } else {
      span.innerHTML =
        '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M4 6l4 4 4-4"/></svg>';
    }
    return span;
  }

  function createCategoryIcon(src) {
    const img = document.createElement('img');
    img.className = 'cat-icon';
    img.src = src;
    img.alt = '';
    img.width = 16;
    img.height = 16;
    img.setAttribute('aria-hidden', 'true');
    return img;
  }

  function getGroupedItems(categoryId) {
    const isAll = categoryId === 'all';
    const expandableIds = new Set(
      state.categories.filter((cat) => cat.mode === 'expandable').map((cat) => cat.id)
    );
    const categoryOrder = new Map(state.categories.map((cat) => [cat.id, cat.order ?? 999]));
    const filtered = state.items
      .filter((item) => {
        if (item.enabled === false) return false;
        return isAll ? expandableIds.has(item.category) : item.category === categoryId;
      })
      .sort((a, b) => {
        if (isAll) {
          const ca = categoryOrder.get(a.category) ?? 999;
          const cb = categoryOrder.get(b.category) ?? 999;
          if (ca !== cb) return ca - cb;
        }
        const ga = a.groupOrder ?? 999;
        const gb = b.groupOrder ?? 999;
        if (ga !== gb) return ga - gb;
        return (a.order ?? 999) - (b.order ?? 999);
      });

    const groups = new Map();
    for (const item of filtered) {
      const groupName = isAll ? '全部項目' : (item.group || '精選項目');
      if (!groups.has(groupName)) groups.set(groupName, []);
      groups.get(groupName).push(item);
    }
    return groups;
  }

  function renderCategories() {
    categoryBar.replaceChildren();

    const filterableCategories = state.categories.filter((cat) => cat.mode === 'expandable');
    const totalCount = state.items.filter(
      (item) => item.enabled !== false && filterableCategories.some((cat) => cat.id === item.category)
    ).length;

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'cat-pill cat-pill--all';
    allBtn.id = 'cat-btn-all';
    allBtn.dataset.categoryId = 'all';
    allBtn.dataset.tone = 'sky';
    const allActive = state.activeCategoryId === 'all';
    if (allActive) allBtn.classList.add('is-active');
    allBtn.setAttribute('aria-pressed', String(allActive));
    allBtn.setAttribute('aria-controls', 'contentStage');
    allBtn.setAttribute('aria-label', '全部項目 ' + totalCount + ' 個');
    const allLabel = document.createElement('span');
    allLabel.textContent = '全部';
    const allCount = document.createElement('span');
    allCount.className = 'cat-count';
    allCount.textContent = String(totalCount);
    allBtn.append(allLabel, allCount);
    allBtn.addEventListener('click', () => toggleCategory('all'));
    categoryBar.append(allBtn);

    state.categories.forEach((cat) => {
      if (cat.mode === 'link') {
        const anchor = document.createElement('a');
        anchor.className = 'cat-pill';
        anchor.href = cat.url;
        anchor.dataset.categoryId = cat.id;
        anchor.dataset.tone = cat.tone || 'sky';
        if (cat.isExternal !== false) {
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          anchor.setAttribute('aria-label', cat.name + '（另開新分頁前往）');
        }

        if (cat.icon) anchor.append(createCategoryIcon(cat.icon));
        const label = document.createElement('span');
        label.textContent = cat.name;
        anchor.append(label, createIndicatorSvg('external'));
        categoryBar.append(anchor);
        return;
      }

      const countValue = state.items.filter(
        (item) => item.enabled !== false && item.category === cat.id
      ).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill';
      btn.id = 'cat-btn-' + cat.id;
      btn.dataset.categoryId = cat.id;
      btn.dataset.tone = cat.tone || 'sky';
      const isActive = state.activeCategoryId === cat.id;
      if (isActive) btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', String(isActive));
      btn.setAttribute('aria-controls', 'contentStage');
      btn.setAttribute('aria-label', cat.name + ' ' + countValue + ' 個項目');

      const label = document.createElement('span');
      label.textContent = cat.name;
      const count = document.createElement('span');
      count.className = 'cat-count';
      count.textContent = String(countValue);
      btn.append(label, count);

      btn.addEventListener('click', () => toggleCategory(cat.id));
      categoryBar.append(btn);
    });
  }

  function updateCategoryStates() {
    const buttons = categoryBar.querySelectorAll('button.cat-pill');
    buttons.forEach((btn) => {
      const isActive = btn.dataset.categoryId === state.activeCategoryId;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function buildCard(item, tone) {
    const card = document.createElement('article');
    card.className = 'item-card';
    card.dataset.itemId = item.id;
    card.dataset.tone = tone;

    const top = document.createElement('div');
    top.className = 'card-top';

    const titleRow = document.createElement('div');
    titleRow.className = 'card-title-row';

    if (item.icon) {
      const badge = document.createElement('span');
      badge.className = 'card-icon-badge';
      badge.setAttribute('aria-hidden', 'true');
      const iconImg = document.createElement('img');
      iconImg.src = item.icon;
      iconImg.alt = '';
      iconImg.width = 17;
      iconImg.height = 17;
      badge.append(iconImg);
      titleRow.append(badge);
    }

    const title = document.createElement('h3');
    title.className = 'card-title';
    if (item.primaryUrl) {
      const titleLink = document.createElement('a');
      titleLink.className = 'card-title-link';
      titleLink.href = item.primaryUrl;
      titleLink.target = '_blank';
      titleLink.rel = 'noopener noreferrer';
      titleLink.textContent = item.title;
      title.append(titleLink);
    } else {
      title.textContent = item.title;
    }

    titleRow.append(title);
    top.append(titleRow);
    card.append(top);

    const categoryName = state.categories.find((cat) => cat.id === item.category)?.name;
    const cardTags = [...new Set([
      categoryName,
      item.group,
      ...(Array.isArray(item.tags) ? item.tags : []),
    ].filter(Boolean))];
    if (cardTags.length > 0) {
      const tagsWrap = document.createElement('div');
      tagsWrap.className = 'card-tags';
      cardTags.forEach((tagText, index) => {
        const tag = document.createElement('span');
        tag.className = index === 0 ? 'card-tag card-tag--category' : 'card-tag';
        tag.textContent = tagText;
        tagsWrap.append(tag);
      });
      card.append(tagsWrap);
    }

    if (item.summary) {
      const summary = document.createElement('p');
      summary.className = 'card-summary';
      summary.textContent = item.summary;
      card.append(summary);
    }

    const actionLinks = Array.isArray(item.links) ? item.links : [];
    if (actionLinks.length > 0) {
      const actions = document.createElement('div');
      actions.className = 'card-actions';

      actionLinks.forEach((link) => {
        const a = document.createElement('a');
        a.className = 'card-action' + (link.primary ? ' card-action--primary' : '');
        a.href = link.url;
        if (link.isExternal !== false) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }

        const label = document.createElement('span');
        label.textContent = link.label;
        a.append(label);

        if (link.isExternal !== false) {
          const ext = document.createElement('span');
          ext.className = 'action-ext';
          ext.textContent = '↗';
          ext.setAttribute('aria-hidden', 'true');
          a.append(ext);
        }

        actions.append(a);
      });

      card.append(actions);
    }

    return card;
  }

  function renderStage() {
    if (!state.activeCategoryId) {
      contentStage.hidden = true;
      contentStage.replaceChildren();
      return;
    }

    const isAll = state.activeCategoryId === 'all';
    const activeCat = isAll
      ? { id: 'all', name: '全部項目', tone: 'sky' }
      : state.categories.find((cat) => cat.id === state.activeCategoryId);
    if (!activeCat) {
      contentStage.hidden = true;
      contentStage.replaceChildren();
      return;
    }

    const groups = getGroupedItems(activeCat.id);
    const items = [...groups.values()].flat();
    const toolbar = document.createElement('div');
    toolbar.className = 'stage-toolbar';

    const count = document.createElement('p');
    count.className = 'stage-count';
    count.textContent = '共 ' + items.length + ' 個項目';
    toolbar.append(count);

    const viewSwitch = document.createElement('div');
    viewSwitch.className = 'view-switch';
    viewSwitch.setAttribute('role', 'group');
    viewSwitch.setAttribute('aria-label', '項目呈現方式');

    [
      { id: 'list', label: '☷ 列表' },
      { id: 'grid', label: '▦ 圖卡' },
    ].forEach((view) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'view-btn' + (state.viewMode === view.id ? ' is-active' : '');
      button.dataset.viewMode = view.id;
      button.setAttribute('aria-pressed', String(state.viewMode === view.id));
      button.textContent = view.label;
      button.addEventListener('click', () => {
        state.viewMode = view.id;
        renderStage();
      });
      viewSwitch.append(button);
    });
    toolbar.append(viewSwitch);

    if (groups.size === 0) {
      const empty = document.createElement('p');
      empty.className = 'stage-message';
      empty.textContent = '目前尚未收錄項目。';
      contentStage.hidden = false;
      contentStage.replaceChildren(toolbar, empty);
      return;
    }

    const stack = document.createElement('div');
    stack.className = 'group-stack';
    stack.setAttribute('role', 'region');
    stack.setAttribute('aria-labelledby', 'cat-btn-' + activeCat.id);

    const showGroupHeading = !isAll && groups.size > 1;
    for (const [groupName, groupItems] of groups.entries()) {
      const section = document.createElement('div');
      section.className = 'card-group';

      if (showGroupHeading) {
        const heading = document.createElement('h2');
        heading.className = 'group-heading';
        heading.textContent = groupName;
        section.append(heading);
      }

      const grid = document.createElement('div');
      grid.className = 'card-grid';
      grid.dataset.view = state.viewMode;
      if (groupItems.length === 1) {
        grid.dataset.cols = '1';
      } else if (groupItems.length === 2) {
        grid.dataset.cols = '2';
      }

      groupItems.forEach((item) => {
        const itemCategory = state.categories.find((cat) => cat.id === item.category);
        grid.append(buildCard(item, isAll ? (itemCategory?.tone || 'sky') : (activeCat.tone || 'sky')));
      });

      section.append(grid);
      stack.append(section);
    }

    contentStage.hidden = false;
    contentStage.replaceChildren(toolbar, stack);
  }

  function toggleCategory(categoryId) {
    state.activeCategoryId = categoryId;
    updateCategoryStates();
    renderStage();
  }

  function setupKeyboardNavigation() {
    categoryBar.addEventListener('keydown', (event) => {
      const items = [...categoryBar.querySelectorAll('.cat-pill')];
      const idx = items.indexOf(document.activeElement);
      if (idx === -1) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        items[(idx + 1) % items.length].focus();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        items[(idx - 1 + items.length) % items.length].focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        items[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        items[items.length - 1].focus();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && state.activeCategoryId) {
        const activeBtn = document.getElementById('cat-btn-all');
        state.activeCategoryId = 'all';
        updateCategoryStates();
        renderStage();
        if (activeBtn) activeBtn.focus();
      }
    });
  }

  async function init() {
    try {
      const response = await fetch(DATA_URL, { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();

      state.categories = (data.categories || [])
        .filter((cat) => cat.enabled !== false)
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
      state.items = data.items || [];

      const defaultId = data.site?.defaultCategory || 'webgame';
      const defaultCat = state.categories.find(
        (cat) => cat.id === defaultId && cat.mode === 'expandable'
      );
      state.activeCategoryId = defaultId === 'all' ? 'all' : (defaultCat ? defaultCat.id : 'all');

      renderCategories();
      renderStage();
      setupKeyboardNavigation();
    } catch (error) {
      contentStage.hidden = false;
      const msg = document.createElement('p');
      msg.className = 'stage-message';
      msg.textContent = '導覽資料暫時無法載入，請以靜態伺服器或 GitHub Pages 開啟本網站。';
      contentStage.replaceChildren(msg);
    }
  }

  init();
})();
