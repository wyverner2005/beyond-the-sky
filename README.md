# 天空之外｜Beyond the Sky

獨立個人知識、閱讀、創作、工具、桌遊與電玩攻略入口網站，採用原生 HTML、CSS、JavaScript 與集中式 `data/links.json` 建構，零外部建置流程，可直接部署至 GitHub Pages。

- **專案名稱**：天空之外（Beyond the Sky）
- **預計 GitHub Repository**：`beyond-the-sky`
- **預計部署網址**：`https://wyverner2005.github.io/beyond-the-sky/`

## 視覺與版面架構

- **淡水彩藍主調背景**：以 `#DCE8F1` 延伸之淡藍水彩紙為基底，搭配極淡暖米白與原野綠水彩暈染，與水彩封面透過羽化遮罩及底部漸層自然銜接。
- **精簡主分類導覽**：首頁封面下方維持六顆小型圓角膠囊按鈕（知識星球直連原站；其餘五類於下方切換展開，預設展開「創作網站」）。
- **淺色多欄卡片內容區**：取消外層大框，改以暖米白（`#F8F6EE`）獨立卡片呈現每個作品、工具、遊戲與攻略，桌面 3 欄（少項時 2 欄）、平板 2 欄、手機 1 欄。

## 目錄結構

```text
beyond-the-sky/
├── index.html                  # 首頁（水彩封面、六大分類膠囊、動態卡片區）
├── styles.css                  # 淡水彩藍背景、封面漸層融合與淺色卡片網格樣式
├── main.js                     # 讀取 data/links.json、渲染分組卡片與鍵盤無障礙
├── README.md                   # 本說明文件
├── data/
│   └── links.json              # 集中管理所有分類、卡片群組、簡介、標籤與多連結
├── assets/
│   ├── hero-desktop.webp       # 桌面無文字水彩封面（ChatGPT 原稿）
│   ├── hero-mobile.webp        # 手機無文字水彩封面（ChatGPT 原稿）
│   ├── background.webp         # 淡水彩網頁背景（ChatGPT 原稿）
│   ├── hero-title-preview.webp # 含標題設計參考圖（不作為正式封面）
│   ├── 素材使用說明.txt         # 素材使用說明
│   └── icons/                  # 六大分類線條 SVG 圖示與 favicon
├── content/
│   └── story-planet-backup/    # 仍依附於故事星球的頁面與相依資源備份
├── reference/
│   ├── design-guide.md         # 視覺與版面設計規範
│   ├── original-links.md       # 原始內容與網址完整盤點清單
│   └── design-preview/         # 桌面版與手機版首頁預覽截圖
└── verification-report.md      # 驗收測試結果與待確認資料紀錄
```

## 維護方式：更新 `data/links.json`

所有分類與卡片內容皆集中於 `data/links.json`，日常新增或調整項目不需修改 HTML/CSS/JS。每張卡片（`items[]`）支援以下欄位：

```json
{
  "id": "bg-7wd",
  "category": "boardgames",
  "group": "桌遊規則、計分與對戰",
  "groupOrder": 1,
  "title": "七大奇蹟：對決",
  "summary": "涵蓋本體、萬神殿、Agora 與 Leaders 的繁中規則、卡圖領袖圖鑑、計分戰績與瀏覽器對戰。",
  "icon": "assets/icons/boardgames.svg",
  "tags": ["2 人", "策略對決"],
  "primaryUrl": "https://wyverner2005.github.io/web-game/7-wonders-duel-guide/#rules",
  "links": [
    { "label": "規則說明", "url": "https://wyverner2005.github.io/web-game/7-wonders-duel-guide/#rules", "isExternal": true },
    { "label": "Web Game", "url": "https://wyverner2005.github.io/web-game/7-wonders-duel/", "isExternal": true, "primary": true }
  ],
  "order": 1,
  "enabled": true
}
```

## 本機預覽與後續部署

1. 本機預覽：於專案根目錄執行 `python3 -m http.server 8000`，瀏覽 `http://localhost:8000/`。
2. 後續部署至 GitHub Pages：解壓 `beyond-the-sky.zip` 推送至 `wyverner2005/beyond-the-sky` 的 `main` 分支根目錄，於 Repository Settings → Pages 選擇 `main` / `/ (root)` 即可。
