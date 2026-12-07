(() => {
  const local = 'assets/bookshelf/';
  const portraits = [
    [3, 'kaladin', '卡拉丁與西兒', '藍披風的卡拉丁手持長矛，西兒化作肩旁的藍色流光'],
    [7, 'shallan', '紗藍與圖樣', '紅髮紗藍手捧素描本，身旁浮著圖樣的幾何線條'],
    [11, 'dalinar', '達利納與颶父', '達利納身穿銀藍鎧甲，背後聚起颶風雲'],
    [15, 'adolin-jasnah', '雅多林與加絲娜', '年輕劍士雅多林與著深紫長衣的加絲娜並肩'],
    [19, 'szeth', '賽司與宵血', '穿白袍的賽司帶著收在鞘中的黑劍宵血'],
    [23, 'hoid-lift', '霍德與利芙特', '黑衣的霍德與拿著麵包的利芙特'],
    [27, 'eshonai-venli', '伊尚尼與凡莉', '有紅黑紋理與甲殼的聆聽者姊妹'],
    [31, 'moash', '摩亞許', '身穿深色斗篷的摩亞許站在雨中'],
    [35, 'taravangian', '塔拉凡吉安', '年長的塔拉凡吉安在高拱圖書室裡手持圖表'],
  ];

  const shop = 'https://www.dragonsteelbooks.com';
  const officialFigures = {
    kaladin: ['Kaladin', 'Screenshot2025-03-03at5.02.16PM.png?v=1741046541&width=480', shop + '/collections/brotherwise-games/products/kaladin-painted-premium-figure'],
    shallan: ['Shallan', 'Screenshot2025-03-03at4.53.28PM.png?v=1741046013&width=480', shop + '/products/shallan-painted-premium-figure'],
    dalinar: ['Dalinar', 'Screenshot2025-03-03at4.54.46PM.png?v=1741046095&width=480', shop + '/products/dalinar-painted-premium-figure'],
  };

  const maps = [
    { src: shop + '/cdn/shop/files/Artboard1.jpg?v=1717546547&width=480', title: '羅沙大陸地圖', alt: 'Isaac Stewart 繪製的彩色羅沙大陸地圖', credit: 'Isaac Stewart · Dragonsteel Books', href: shop + '/products/roshar-map-poster' },
    { src: 'https://cdn.shopify.com/s/files/1/0886/8082/5106/files/Roshar-2003-300x231-1.jpg', title: '羅沙早期地圖草稿（約 2003）', alt: '羅沙地圖早期手繪草稿', credit: 'Brandon Sanderson 官網 · 世界地圖創作筆記', href: 'https://www.brandonsanderson.com/blogs/blog/annotation-the-way-of-kings-world-map' },
  ];

  const radianceCover = {
    src: 'https://cdn.shopify.com/s/files/1/0886/8082/5106/files/Words-of-Radiance-200x300.jpg',
    title: '《燦軍箴言》英文版封面',
    alt: '《燦軍箴言》英文版封面原畫',
    credit: 'Michael Whelan · Brandon Sanderson 官網',
    href: 'https://www.brandonsanderson.com/blogs/blog/words-of-radiance-chapter-climax-1',
  };

  const chronicleArt = [
    ['shattering', '雅多納西崩碎', '以碎裂的光芒呈現雅多納西崩碎的意象。'],
    ['oathpact', '九位神將棄誓', '戰後棄劍象徵九位神將退出誓盟，仍在布雷司的塔恩看守原來的約定。'],
    ['king', '橋四隊在高塔之戰折返', '卡拉丁選擇放棄逃生機會，帶隊回到裂谷救援達利納。', 6],
    ['radiance', '兩道風暴之間的誓門', '納拉克即將被風暴吞沒，紗藍找到通往兀瑞席魯的撤退路線。', 8],
    ['edgedancer', '利芙特走進耶達的巷道', '她靠傾聽被忽略的人追查線索，也逐步理解緣舞師的職責。', 10],
    ['oathbringer', '賽勒城的垂裂點', '達利納開啟垂裂點，讓同盟一方的燦軍重新取得力量。', 12],
    ['dawnshard', '芮心遠望阿奇那', '流浪帆號駛近艾米亞群島，船員將碰到由無眠者守護的秘密。', 14],
    ['rhythm', '娜凡妮與菈伯奈研究光', '敵我雙方在塔城同桌做實驗，研究成果也改變彼此在戰爭中的生死。', 16],
  ];

  const factionPortraits = [
    [1, 'factions', '羅沙四大陣營代表', '由左至右為達利納（君主同盟）、凡莉（搖擺陣營）、塔拉凡吉安（憎惡陣營）、墨瑞茲（獨立與星際勢力）'],
    [4, 'kholin', '科林王室', '娜凡妮居中，達利納、加絲娜與雷納林同框。'],
    [6, 'bridge-four', '橋四隊核心成員', '大石、席格吉、洛奔、瑞連與泰夫。'],
    [8, 'heralds', '神將群像', '塔恩、艾希、艾沙、納勒與卡拉克。'],
  ];

  const scenes = {
    1: [0, { src: local + 'stormlight-background.webp', title: '風暴中的高塔城', alt: '風雨與雲霧籠罩岩壁上的高塔城', credit: '本站場景插畫' }],
    3: [2, { src: local + 'stormlight-light.webp', title: '風暴中的魔晶與銀劍', alt: '風暴中的彩色魔晶與銀色長劍', credit: '本站場景插畫' }],
    4: [2, { src: local + 'stormlight-sea.webp', title: '暴風黑曜海上的孤舟', alt: '孤舟航過黑曜石般的幽界海面', credit: '本站場景插畫' }],
  };

  const body = document.getElementById('ch-body');
  const reader = document.getElementById('reader-view');
  const toggle = document.getElementById('guide-illustrations-toggle');
  const preference = 'stormlight-guide:illustrations';
  try { toggle.checked = localStorage.getItem(preference) !== 'hidden'; } catch {}
  reader.classList.toggle('guide-hide-illustrations', !toggle.checked);
  toggle.addEventListener('change', () => {
    reader.classList.toggle('guide-hide-illustrations', !toggle.checked);
    try { localStorage.setItem(preference, toggle.checked ? 'shown' : 'hidden'); } catch {}
  });

  function newTab(href) {
    const link = document.createElement('a');
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function figure({ src, alt, title, credit, href, captionDetail }) {
    const figure = document.createElement('figure');
    figure.className = 'guide-figure';
    const image = document.createElement('img');
    image.alt = alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => {
      image.hidden = true;
      figure.classList.add('guide-image-unavailable');
    }, { once: true });
    const media = href ? newTab(href) : document.createElement('div');
    media.className = 'guide-figure-media';
    media.append(image);
    const caption = document.createElement('figcaption');
    const name = document.createElement('span');
    name.textContent = title;
    const source = href ? newTab(href) : document.createElement('span');
    source.textContent = credit + (href ? ' ↗' : '');
    caption.append(name);
    if (captionDetail) {
      const detail = document.createElement('span');
      detail.textContent = captionDetail;
      caption.append(detail);
    }
    caption.append(source);
    figure.append(media, caption);
    image.src = src;
    return figure;
  }

  function illustrationRow(type, items) {
    const row = document.createElement('div');
    row.className = 'guide-illustrations ' + type;
    row.append(...items.map(figure));
    return row;
  }

  function insert(block, type, items) {
    body.children[block]?.querySelector('.guide-block')?.prepend(illustrationRow(type, items));
  }

  function renderChronicleIllustrations() {
    for (const [id, title, captionDetail, block] of chronicleArt) {
      const item = {
        src: local + 'stormlight-chronicle-' + id + '.webp',
        title,
        alt: title + '插畫',
        captionDetail,
        credit: '本站生成插畫',
      };
      if (block !== undefined) {
        insert(block, 'guide-faction-figure', [item]);
      } else {
        const marker = body.querySelector('[data-chronicle-art="' + id + '"]');
        marker?.parentElement.after(illustrationRow('guide-faction-figure', [item]));
        marker?.remove();
      }
    }
    body.children[9]?.querySelector('.guide-block')?.append(illustrationRow('guide-edition-figure', [radianceCover]));
  }

  function renderIllustrations(chapter) {
    if (chapter === 0) {
      for (const [block, id, title, alt] of portraits) {
        const images = [{ src: local + 'stormlight-portrait-' + id + '.webp', title, alt, credit: '本站生成插畫' }];
        const official = officialFigures[id];
        if (official) {
          const [name, file, href] = official;
          images.push({ src: shop + '/cdn/shop/files/' + file, title: '官方角色造型', alt: name + ' 的官方彩繪模型', credit: 'Dragonsteel Books · 彩繪模型', href });
        }
        insert(block, 'guide-portraits', images);
      }
    } else if (chapter === 1) {
      const [block, scene] = scenes[chapter];
      insert(block, 'guide-scene-figure', [scene]);
      for (const [index, id, title, captionDetail] of factionPortraits) {
        insert(index, 'guide-faction-figure', [{
          src: local + 'stormlight-group-' + id + '.webp',
          title,
          alt: title + '插畫',
          captionDetail,
          credit: '本站生成插畫',
        }]);
      }
    } else if (chapter === 2) {
      insert(2, 'guide-map-figures', maps);
    } else if (chapter === 5) {
      renderChronicleIllustrations();
    } else if (scenes[chapter]) {
      const [block, illustration] = scenes[chapter];
      insert(block, 'guide-scene-figure', [illustration]);
    }
  }

  body.addEventListener('reader:chapter-rendered', event => renderIllustrations(event.detail.index));
})();
