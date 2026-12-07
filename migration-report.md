# 天空之外（Beyond the Sky）網站遷移與雙向連結重整報告

- **執行日期**：2026-12-07
- **正式上線網址**：https://wyverner2005.github.io/beyond-the-sky/
- **主 Repository**：https://github.com/wyverner2005/beyond-the-sky

---

## 一、已修改的 Repository 清單與 Commit ID

| Repository | 狀態 | Commit ID | 修改摘要 |
| :--- | :--- | :--- | :--- |
| **`wyverner2005/beyond-the-sky`** | **已推送並部署至 GitHub Pages** | `ddb12d701f1a11a5a47dabbf745679585b8eb194` | 搬遷 5 個原依附於故事星球的頁面（含完整 CSS/JS、25 張颶光典籍 WebP 插畫與羅沙繁中互動地圖 `roshar-hant.html`）、新增進度 JSON 匯出／匯入與「返回天空之外」導覽 |
| **`wyverner2005/beyond-the-sky`** | **已推送並部署至 GitHub Pages** | `c9a87692d1b7585d36ff8e03c0fbbbd4676ac474` | 確認 5 個新頁面皆回傳 HTTP 200 後，更新 `data/links.json`（含所有子連結與段落錨點） |
| **`wyverner2005/web-game`** | **本機已提交，待授權推送（HTTP 403）** | `bfc308825a3d4d7bd6cdea4f2a24da725f5e595f` | 更新 5 處原本返回故事星球的連結為「返回天空之外」，並於 GWENT 攻略頂部列新增「← 返回天空之外」；完整保留規則站 ↔ Web Game 功能性雙向連結與遊戲引擎 |
| **`wyverner2005/knowledge-planet`** | **本機已提交，待授權推送（HTTP 403）** | `7cc846761d3c04de37ea52eff8f8b273ae157adb` | 確認原站無返回故事星球連結後，於首頁（`index.html`）、探索星球（`explore.html`）、醫學工具（`medical-tools.html`）頂部導覽列新增「返回天空之外」入口；未更動任何醫學筆記與閱讀配色 |
| **`wyverner2005/clinic-notes`（山裡有光）** | **未修改** | — | 依規範不在本次修改範圍內 |
| **`wyverner2005/story-planet` / GPT Sites** | **未修改（無 GPT Sites 編輯權限）** | — | 正式版故事星球託管於 ChatGPT Sites（`journeys-on-earth.wyverner.chatgpt.site`），詳見第六與第七節待處理清單 |

> **權限說明（GitHub 遠端環境限制）**：目前本工作階段的 GitHub App 憑證僅綁定本專案新建立的 `wyverner2005/beyond-the-sky`，因此對既有公開 Repository `wyverner2005/web-game` 與 `wyverner2005/knowledge-planet` 執行 `git push` 時回傳 `HTTP 403 Permission denied`。兩份變更已完成本地提交並通過測試（含 `age-of-galaxy/tests/modal-navigation.test.mjs` 全數通過），只要將 `wyverner2005/web-game` 與 `wyverner2005/knowledge-planet` 加入此 Antigravity 專案資源，即可直接推送。

---

## 二、五個搬遷頁面的新網址（全數已上線驗證）

所有五個頁面皆先比對故事星球正式線版本、Google Drive `Temp` 資料夾版本及 `content/story-planet-backup/`，確認故事星球正式線版本為最新完整版（其中 `witcher-3.html` 與 Google Drive 2026-12-07 版本 SHA-256 完全一致；`stormlight-guide`、`well-dweller`、`nier-automata` 故事星球正式線皆較 2026-11-24/25 Drive 舊檔更新且完整）。搬遷過程保留 100% 原文、深色閱讀／遊戲攻略樣式、互動元件與段落 ID，不縮減內容。

| 分類 | 作品名稱 | 新正式網址（天空之外） | 驗證子錨點／附屬頁 |
| :--- | :--- | :--- | :--- |
| 星際書房 | 我可能錯了 | https://wyverner2005.github.io/beyond-the-sky/library/i-may-be-wrong/ | 原圖 `assets/books/i-may-be-wrong-cover.png`、翻牌與清單互動 |
| 星際書房 | 颶光典籍總複習 | https://wyverner2005.github.io/beyond-the-sky/library/stormlight-guide/ | 完整 25 張 WebP 角色／編年史／陣營插畫、附屬繁中互動地圖 [roshar-hant.html](https://wyverner2005.github.io/beyond-the-sky/library/stormlight-guide/roshar-hant.html) 與 OpenCC 書籤工具 |
| 電玩攻略 | 巫師 3：狂獵 | https://wyverner2005.github.io/beyond-the-sky/videogames/witcher-3/ | `#tab-beginner`、`#tab-quests`、`#tab-builds`、`#tab-gwent`（已補齊直接依 hash 切換分頁功能） |
| 電玩攻略 | 黯井微光｜Well Dweller | https://wyverner2005.github.io/beyond-the-sky/videogames/well-dweller/ | `#maps`、`#route`、`#endings`、`#checklist` |
| 電玩攻略 | 尼爾：自動人形｜NieR:Automata | https://wyverner2005.github.io/beyond-the-sky/videogames/nier-automata/ | `#sec-route`、`#sec-endings`、`#sec-checklist` |

---

## 三、已更新與待推送的雙向連結清單

### 1. 已上線生效（`beyond-the-sky`）
- `data/links.json`：上述 5 個項目之 `primaryUrl` 與全部子按鈕連結（含段落錨點）均已切換至 `https://wyverner2005.github.io/beyond-the-sky/...`，目前 `data/links.json` 已無任何 `journeys-on-earth.wyverner.chatgpt.site` 連結。
- 5 個搬遷頁面（含 `roshar-hant.html`）內所有原「返回故事星球／回星際書房／返回電玩攻略」導覽列均已改為 **「返回天空之外」**（指向 `../../` → `https://wyverner2005.github.io/beyond-the-sky/`）。

### 2. 已於本機提交、待專案授權後推送（`web-game` Commit `bfc3088`）
| 檔案 | 修改內容 | 保留的功能性連結（未更動） |
| :--- | :--- | :--- |
| `7-wonders-duel-guide/index.html` | 頂部 `.sp-return-bar` 與頁尾 `.story-link` 改為「返回天空之外」→ `https://wyverner2005.github.io/beyond-the-sky/` | `../7-wonders-duel/`（開啟網頁遊戲）、`duel-chronicle-tw.wyverner.chatgpt.site/#history`（舊站戰績 JSON 匯出） |
| `7-wonders-duel/index.html` | `#duel-utility` 第一顆按鈕改為「返回天空之外」→ `https://wyverner2005.github.io/beyond-the-sky/` | `../7-wonders-duel-guide/#rules`、`#cards` |
| `santorini.html` | 導覽列第二顆按鈕改為「返回天空之外」→ `https://wyverner2005.github.io/beyond-the-sky/` | `https://santorini-aegean-tw.wyverner.chatgpt.site/`（桌遊規則與神明圖鑑） |
| `age-of-galaxy/js/ui.js` | 開局頁「返回故事星球」改為「返回天空之外」→ `https://wyverner2005.github.io/beyond-the-sky/` | `../age-of-galaxy-guide/#factions`（角色圖鑑與規則） |
| `age-of-galaxy-guide/index.html` | `.sp-return-bar`、頁首 `.backlink`、頁尾 `.backlink` 皆改為「返回天空之外」→ `https://wyverner2005.github.io/beyond-the-sky/` | `../age-of-galaxy/`（遊玩 Web Game） |
| `GWENT_巫師之昆特牌_官方風格互動攻略.html` | 原無返回按鈕；於 `.topbar` 新增 `.btn-pill` 樣式之「← 返回天空之外」 | 原站全部外部資料庫與攻略連結 |

### 3. 已於本機提交、待專案授權後推送（`knowledge-planet` Commit `7cc8467`）
- 檢查全站後確認原無任何指向 `journeys-on-earth` 的按鈕。
- 於 `index.html`（`.kp-nav-links`）、`explore.html`（`.atlas-nav`）、`medical-tools.html`（`.kp-nav-links`）新增「返回天空之外」連結（指向 `https://wyverner2005.github.io/beyond-the-sky/`），未修改任何醫學筆記與深淺配色。

---

## 四、原始資料備份位置

1. **Repository 原始備份**：`beyond-the-sky/content/story-planet-backup/` 維持原狀未修改，保留搬遷前原始 5 份 HTML 與相依檔案。
2. **Google Drive 原始來源**：
   - 天空之外專案資料夾：`https://drive.google.com/drive/folders/1zWQOg-SWuwA7Ma_FvzbpqGn05rvueiTy`
   - Google Drive `Temp` 資料夾（ID：`1oF6LCoTQIGuSRmvkhp8r7MJLTHXbgM3_`）：保留 `01-黯井微光_Well Dweller`、`02-NieR:Automata`、`14-颶光典籍總複習完整指南`、`witcher-3.html` 等原始檔。
3. **故事星球原頁**：`https://journeys-on-earth.wyverner.chatgpt.site/` 上原有 5 頁目前皆維持原狀未刪除，避免影響尚未匯出舊進度的使用者。

---

## 五、網站功能實機測試結果（Playwright / Chromium 正式線驗收）

於 GitHub Pages 正式網址實機執行 16 組自動化測試（桌面 `1440×900` ＋ 手機 `390×844`）：

| 測試對象 | HTTP | 本站 404 | Console / JS Error | 關鍵驗收項目 |
| :--- | :---: | :---: | :---: | :--- |
| 天空之外首頁（桌面 `1440×900`） | 200 | 0 | 0 | 六大分類單列、預設展開「創作網站」（8 卡）、淡水彩藍風格維持不變、`scrollWidth = 1440`、星際書房 2 卡與電玩攻略 3 款遷移作品連結皆已指向新網址 |
| 天空之外首頁（手機 `390×844`） | 200 | 0 | 0 | 無橫向溢出（`scrollWidth = 390`）、卡片單欄、分類切換正常 |
| `library/i-may-be-wrong/` | 200 | 0 | 0 | 封面圖正常載入、2 處「返回天空之外」正常、進度匯出／匯入按鈕正常、手機 `scrollWidth = 390` |
| `library/stormlight-guide/` | 200 | 0 | 0 | 章節切換與閱讀器正常、本地 WebP 插畫全數載入（0 破圖）、`roshar-hant.html` 與繁中書籤工具正常載入、手機 `scrollWidth = 390` |
| `videogames/witcher-3/`（含 4 個分頁錨點） | 200 | 0 | 0 | `#tab-beginner`、`#tab-quests`、`#tab-builds`、`#tab-gwent` 直連皆自動切換顯示對應分頁、2 處「返回天空之外」與進度匯出／匯入正常、手機 `scrollWidth = 390` |
| `videogames/well-dweller/`（含 3 個錨點） | 200 | 0 | 0 | `#maps`、`#route`、`#endings` 錨點存在、4 處「返回天空之外」與進度匯出／匯入正常、手機 `scrollWidth = 390` |
| `videogames/nier-automata/`（含 3 個錨點） | 200 | 0 | 0 | `#sec-route`、`#sec-endings`、`#sec-checklist` 錨點存在、2 處「返回天空之外」與進度匯出／匯入正常、手機 `scrollWidth = 390` |

---

## 六、尚未完成或無法由本環境直接修改的 GPT Sites 清單

以下網站託管於 **ChatGPT Sites（`*.wyverner.chatgpt.site`）**，本環境無 ChatGPT Sites 的專案編輯與部署權限，故維持原狀並提供精確待修改清單：

### A. 外部 GPT Sites 返回入口待改為「返回天空之外」（`https://wyverner2005.github.io/beyond-the-sky/`）

| 網站名稱 | 網址 | 存取狀態 | 實測待修改的返回故事星球連結 |
| :--- | :--- | :---: | :--- |
| 工業革命：伯明翰 | https://brass-birmingham-companion.wyverner.chatgpt.site | HTTP 200 | `<a class="sp-return-link" href="https://journeys-on-earth.wyverner.chatgpt.site/#boardgameShelf">返回故事星球</a>` |
| 花磚物語 | https://azul-palace-tw.wyverner.chatgpt.site | HTTP 200 | 2 處：`a.sp-return-link`（返回故事星球）與頁尾 `返回故事星球・桌遊專區 ↗` |
| 富饒之城：王城紀事 | https://citadels-classic-tw.wyverner.chatgpt.site | HTTP 200 | 2 處：`a.sp-return-link`（返回故事星球）與 `a.btn.outline`（返回故事星球・桌遊專區 ↗） |
| 殺戮尖塔 2 | https://spire-2-field-guide.wyverner.chatgpt.site | HTTP 200 | 2 處：`a.sp-return-link` 與 `a.story-return`（皆連至 `#pcgameShelf`） |
| 歷史巨輪 | https://through-the-ages-guide.wyverner.chatgpt.site | HTTP 200 | 3 處：`a.sp-return-link`、頂部列「故事星球」、頁尾「返回故事星球・電玩攻略區」 |
| 世界探索星球 | https://world-explorer-planet.wyverner.chatgpt.site | HTTP 401（私人網站需登入） | 登入後於 ChatGPT Sites 專案檢查並將原本「返回故事星球」改為「返回天空之外」 |
| Santorini・愛琴海神殿 | https://santorini-aegean-tw.wyverner.chatgpt.site | HTTP 401（私人網站需登入） | 登入後將原本「返回故事星球」改為「返回天空之外」；**務必保留**連往 `santorini.html` Web Game 的功能性連結 |
| 妙語說書人計分系統 | https://dixit-three-story-score.wyverner.chatgpt.site | HTTP 401（私人網站需登入） | 登入後將原本「返回故事星球」改為「返回天空之外」；**請勿清除**既有計分 `localStorage` |

---

## 七、第五階段：故事星球首頁精簡待執行清單（GPT Sites）

因正式版故事星球（`https://journeys-on-earth.wyverner.chatgpt.site/`）位於 ChatGPT Sites，本環境無法直接修改與部署，**以下為待您於 ChatGPT Sites 專案內執行的精確清單**（請確認前述搬遷與雙向連結皆滿意後再執行）：

### 應自故事星球首頁（`index.html`）移除的 6 個舊入口區塊
1. **知識星球連結**：`<a class="knowledge-planet-link" href="https://wyverner2005.github.io/knowledge-planet/" ...>知識星球</a>`（約 L23）
2. **星際書房折疊面板**：`<details class="creative-shelf reading-shelf" id="readingShelf">...</details>`（含 `#readingShelfPanel`，約 L24–L42）
3. **創作網站折疊面板**：`<details class="creative-shelf" id="creativeShelf">...</details>`（含 `#creativeSiteList`，約 L43–L46）與對應 `assets/trips.json` 內的 `standaloneWebsites` 陣列（4 項：世界探索星球、3 款 Web Game）
4. **百寶箱折疊面板**：`<details class="creative-shelf toolbox-shelf" id="toolboxShelf">...</details>`（含 `#toolboxShelfPanel`，約 L47–L61）
5. **桌遊專區折疊面板**：`<details class="creative-shelf boardgame-shelf" id="boardgameShelf">...</details>`（含 `#boardgameShelfPanel`，約 L62–L82）
6. **電玩攻略折疊面板**：`<details class="creative-shelf pcgame-shelf" id="pcgameShelf">...</details>`（含 `#pcgameShelfPanel`，約 L83 以下）

### 務必完整保留於故事星球的內容
- 世界旅行地圖、台灣旅行地圖（`#mapStage`、`#regionToggles`、`#taiwanFilmList`、`#timeline`、`#tripCards`）與所有旅行文章及家庭紀錄。
- **Chad 記分系統** 與 **Chris 記分系統** 之原有入口、網址、返回按鈕與資料儲存方式維持不變。
- **不要**在故事星球首頁新增「天空之外」的連結，讓兩站維持完全獨立。
- 舊路徑的 5 個頁面（`i-may-be-wrong.html`、`stormlight-guide.html`、`witcher-3.html`、`well-dweller.html`、`nier-automata.html`）建議**暫時保留**（或確認已無舊進度需要匯出後再設為提示頁／轉址），避免舊網域 `localStorage` 無法讀取。

---

## 八、資料儲存與存檔遷移注意事項（重要）

由於瀏覽器同源政策，舊網域 `https://journeys-on-earth.wyverner.chatgpt.site` 與新網域 `https://wyverner2005.github.io` 的 `localStorage` 各自獨立，**不會互相覆蓋，也不會自動同步**。

### 1. 五個搬遷頁面的 `localStorage` 鍵名盤點
| 頁面 | `localStorage` Key | 用途 | 遷移支援 |
| :--- | :--- | :--- | :--- |
| 我可能錯了 | `book_imaybewrong_v3_checklist`、`book_imaybewrong_v3_theme` | 日常微行動勾選清單、深淺主題 | 新頁已內建「匯出／匯入進度 JSON」（採非破壞性合併） |
| 颶光典籍總複習 | `stormlight-guide:illustrations`、`novel-reader.js` 內建書籤與閱讀偏好鍵 | 插畫開關、閱讀位置與字體設定 | 屬閱讀偏好，原頁保留不動 |
| 巫師 3：狂獵 | `w3_remastered_2026_guide_v1` | 全域探索與開局設定勾選進度 | 新頁已內建「匯出進度／匯入進度」（採非破壞性合併） |
| 黯井微光 Well Dweller | `well_dweller_guide_checklist_v1` | 100% 攻略進度清單 | 新頁已內建「匯出進度 JSON／匯入進度 JSON」（採非破壞性合併） |
| 尼爾：自動人形 | `nier_automata_guide_checklist_v1` | 100% 攻略進度清單 | 新頁已內建「匯出進度 JSON／匯入進度 JSON」（採非破壞性合併） |

### 2. 若您在舊網域已有勾選進度，如何無痛轉移至天空之外？
1. 在原瀏覽器開啟舊網域頁面（例如 `https://journeys-on-earth.wyverner.chatgpt.site/well-dweller.html`），按 `F12` 開啟 DevTools Console，執行下列對應指令即可下載舊進度 JSON：
   ```js
   // 依頁面替換 key：
   // Well Dweller: 'well_dweller_guide_checklist_v1'
   // NieR:Automata: 'nier_automata_guide_checklist_v1'
   // Witcher 3: 'w3_remastered_2026_guide_v1'
   // 我可能錯了: 'book_imaybewrong_v3_checklist'
   ((k) => {
     const raw = localStorage.getItem(k);
     if (!raw) return console.log('此頁無既有紀錄');
     const a = document.createElement('a');
     a.href = URL.createObjectURL(new Blob([raw], { type: 'application/json' }));
     a.download = k + '.json';
     a.click();
   })('well_dweller_guide_checklist_v1');
   ```
2. 前往天空之外的新網址，點選攻略清單旁的 **「匯入進度 JSON」** 選擇剛下載的檔案，即可完成合併匯入且不會覆蓋您在新站已勾選的項目。
3. **桌遊計分、Web Game 對戰紀錄、Chad／Chris 記分系統**：本次未變更其託管網域（`wyverner2005.github.io/web-game` 與原有外部服務均維持原網域），既有歷史戰績與存檔完全不受影響。
