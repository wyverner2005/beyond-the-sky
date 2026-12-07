(() => {
  const sanderson = 'https://www.brandonsanderson.com';
  const coppermind = 'https://coppermind.net/wiki/';
  const resources = {
    atlasHant: ['羅沙互動地圖｜繁中切換', '星際書房', '把原站的選單、時間軸和人物介紹轉成台灣繁中。', 'roshar-hant.html'],
    atlas: ['羅沙互動地圖', '17th Shard', '按故事時間查看角色行程，先設定已讀進度。', 'https://roshar.17thshard.com/'],
    kings: ['《王者之路》官方圖集', 'Brandon Sanderson 官網', '原書地圖與內頁插圖，範圍為第一冊。', sanderson + '/pages/the-way-of-kings-art-gallery'],
    shadesmar: ['幽界地圖：失落之光海', 'Coppermind・原書插圖', '《引誓之劍》的幽界地圖，含第三冊資訊。', coppermind + 'File:Sea_of_Lost_Lights.jpg'],
    kaladin: ['卡拉丁｜人物圖集', 'Coppermind', '查看卡拉丁與西兒的插畫、作者及圖像來源。可能含第五冊劇透。', coppermind + 'Kaladin/Gallery'],
    shallan: ['紗藍｜人物圖集', 'Coppermind', '紗藍與圖樣的多種描繪，可能含第五冊劇透。', coppermind + 'Shallan_Davar/Gallery'],
    dalinar: ['達利納｜人物圖集', 'Coppermind', '達利納在不同時期的造型與場景，可能含第五冊劇透。', coppermind + 'Dalinar_Kholin/Gallery'],
    navani: ['娜凡妮｜人物圖集', 'Coppermind', '科林王室與法器研究相關角色，可能含第五冊劇透。', coppermind + 'Navani_Kholin/Gallery'],
    bridge: ['橋四隊｜隊員圖文', 'Coppermind', '查看橋四隊的成員與相關圖像。可能含第五冊劇透。', coppermind + 'Bridge_Four'],
    heralds: ['神將｜原書插畫幕後', 'Brandon Sanderson 官網', '《引誓之劍》神將扉頁插畫的創作說明與畫家連結。', sanderson + '/blogs/blog/oathbringer-art-roundup-part-1'],
    adolin: ['雅多林｜人物圖集', 'Coppermind', '盔甲、碎刃與人物合畫，可能含第五冊劇透。', coppermind + 'Adolin_Kholin/Gallery'],
    radiance: ['《燦軍箴言》內頁圖解', 'Coppermind・原書插圖', '翻看地圖、紗藍的手稿與原書的圖像設定，含第二冊資訊。', coppermind + 'Words_of_Radiance/Interior_art'],
    oathbringer: ['《引誓之劍》內頁圖解', 'Coppermind・原書插圖', '誓門與幽界等圖像設定，含第三冊資訊。', coppermind + 'Oathbringer/Interior_art'],
    paintings: ['颶光典籍封面原畫', 'Michael Whelan 官網', '從封面畫家本人的圖廊欣賞系列作品及創作說明。', 'https://www.michaelwhelan.com/stormlight/'],
    lore: ['羅沙世界與歷史複習', '17th Shard', '從羅沙世界的背景一路讀到第四冊事件，含前四冊劇透。', 'https://www.17thshard.com/news/features/stormlight-archive-recap-world-and-history-r1056/'],
    recap: ['五冊前劇情速讀', 'Reactor', '英文總複習，串起本傳前四冊與兩部中篇。', 'https://reactormag.com/before-wind-and-truth-a-quick-and-dirty-recap-of-brandon-sandersons-stormlight-archive-to-date/'],
    series: ['官方系列書目與介紹', 'Brandon Sanderson 官網', '核對各冊書名、封面與出版資訊，包含第五冊簡介。', sanderson + '/pages/the-stormlight-archive-series'],
  };
  const groups = [
    ['地圖', ['atlas', 'kings', 'shadesmar']],
    ['人物圖', ['kaladin', 'shallan', 'dalinar', 'navani', 'adolin']],
    ['圖解與劇情導讀', ['radiance', 'oathbringer', 'paintings', 'lore', 'recap', 'series']],
  ];
  const chapterResources = [
    ['kaladin', 'shallan', 'dalinar', 'adolin'], ['navani', 'bridge', 'heralds', 'lore'],
    ['atlasHant', 'atlas', 'kings'], ['radiance', 'oathbringer'], ['shadesmar', 'oathbringer'],
    ['atlasHant', 'atlas', 'recap', 'lore'], ['series'], ['series', 'paintings'],
  ];
  const chapterLabels = ['核心人物', '陣營與盟友', '羅沙地理', '燦軍與魔法', '幽界與據點', '編年史與劇情', '設定勘誤', '參考來源'];

  // Each pair adds a link in both directions. Indices refer to existing reading blocks.
  const connections = [
    [[0, 3, '卡拉丁與西兒'], [1, 6, '橋四隊']],
    [[0, 7, '紗藍與圖樣'], [3, 2, '燦軍十團與波力']],
    [[0, 11, '達利納與颶父'], [1, 4, '科林王室與盟友']],
    [[0, 15, '雅多林與加絲娜'], [4, 6, '榮譽靈城市與次靈']],
    [[0, 35, '塔拉凡吉安'], [5, 1, '羅沙關鍵轉折']],
    [[1, 1, '羅沙四大勢力'], [2, 2, '第五冊的三大舞台']],
    [[1, 8, '魄散與關鍵煉魔'], [3, 5, '九種煉魔烙印']],
    [[2, 4, '東西部與邊境諸國'], [4, 4, '幽界貿易與跨星據點']],
    [[3, 7, '法器與誓門'], [4, 2, '幽界三片珠海']],
    [[2, 2, '第五冊的三大舞台'], [5, 5, '各冊劇情']],
    [[5, -1, '編年史與劇情'], [6, -1, '設定勘誤']],
    [[6, -1, '設定勘誤'], [7, -1, '參考來源']],
  ];

  const make = (tag, className, text = '') => {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
  };

  function externalLink(id, showDescription = false) {
    const [title, provider, description, href] = resources[id];
    const link = make('a', 'guide-resource-link');
    link.href = href;
    const outside = href.startsWith('https://');
    if (outside) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    link.append(make('span', 'guide-resource-name', title + (outside ? ' ↗' : '')), make('span', 'guide-resource-provider', provider));
    if (showDescription) link.append(make('span', 'guide-resource-description', description));
    else {
      link.title = description;
      if (description.includes('第五冊劇透')) link.append(make('span', 'guide-resource-provider', '可能含第五冊劇透'));
    }
    return link;
  }

  const resourceList = document.getElementById('guide-resource-list');
  for (const [label, ids] of groups) {
    const group = make('div', 'guide-resource-group');
    group.append(make('h3', 'guide-links-title', label), ...ids.map(id => externalLink(id, true)));
    resourceList.append(group);
  }

  const body = document.getElementById('ch-body');
  const related = document.getElementById('guide-related');

  function fragment(chapter, block) {
    return '#chapter-' + (chapter + 1) + (block < 0 ? '' : '-section-' + (block + 1));
  }

  function internalLink(chapter, block, label) {
    const link = make('a', 'guide-cross-link', label);
    link.href = fragment(chapter, block);
    link.dataset.guideLink = '';
    return link;
  }

  function renderLinks() {
    const chapter = state.chapterIndex;
    const sections = make('div', 'guide-cross-list');
    const relatedChapters = new Set();
    for (const pair of connections) {
      const here = pair.findIndex(entry => entry[0] === chapter);
      if (here < 0) continue;
      const [, sourceBlock] = pair[here];
      const [targetChapter, targetBlock, targetLabel] = pair[1 - here];
      relatedChapters.add(targetChapter);
      if (sourceBlock < 0) continue;
      const source = body.children[sourceBlock].querySelector('.guide-block');
      let inline = source.querySelector('.guide-inline-links');
      if (!inline) {
        inline = make('div', 'guide-inline-links');
        source.append(inline);
      }
      inline.append(internalLink(targetChapter, targetBlock, '↔ ' + targetLabel));
    }
    for (const targetChapter of relatedChapters) {
      sections.append(internalLink(targetChapter, -1, chapterLabels[targetChapter]));
    }
    const external = make('div', 'guide-chapter-resources');
    external.append(...chapterResources[chapter].map(id => externalLink(id)));
    related.replaceChildren(make('h2', 'guide-links-title', '相關章節'), sections,
      make('h2', 'guide-links-title', '相關圖文'), external);
  }

  function readTarget(urlHash) {
    const match = /^#chapter-([1-9][0-9]*)(?:-section-([1-9][0-9]*))?$/.exec(urlHash);
    if (!match) return null;
    const chapter = Number(match[1]) - 1;
    const block = match[2] ? Number(match[2]) - 1 : -1;
    if (!BOOK_DATA.chapters[chapter] || block >= BOOK_DATA.chapters[chapter].paragraphs.length) return null;
    return { chapter, block };
  }

  function follow(target, focus = false) {
    openChapter(target.chapter, target.block < 0 ? null : target.block);
    if (!focus) return;
    const destination = target.block < 0 ? document.getElementById('ch-title') :
      body.children[target.block].querySelector('.guide-block');
    const heading = destination.querySelector('h2, h3') || destination;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-guide-link]');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = readTarget(link.hash);
    if (!target) return;
    event.preventDefault();
    const source = link.closest('.para-wrap');
    const sourceHash = fragment(state.chapterIndex, source ? Number(source.dataset.pidx) : -1);
    history.replaceState(history.state, '', sourceHash);
    history.pushState(null, '', link.hash);
    follow(target, true);
  });

  window.addEventListener('popstate', () => {
    const target = readTarget(location.hash);
    if (target) follow(target, true);
  });

  function clearFragment() {
    history.replaceState(history.state, '', location.pathname + location.search);
  }

  body.addEventListener('reader:chapter-rendered', event => {
    const target = readTarget(location.hash);
    const { index, targetParaIndex } = event.detail;
    if (target && (target.chapter !== index || target.block !== (targetParaIndex ?? -1))) clearFragment();
    renderLinks();
  });

  document.getElementById('btn-go-cover').addEventListener('click', () => {
    if (readTarget(location.hash)) clearFragment();
  });

  const initialTarget = readTarget(location.hash);
  if (initialTarget) follow(initialTarget);
  else if (location.hash === '#guide-resources') {
    if (state.view === 'reader') showCover();
    document.getElementById('guide-resources').scrollIntoView();
  } else if (state.view === 'reader') {
    renderLinks();
  }
})();
