# MyJupasCalc

香港五所大學 JUPAS 分數計算與 2026 收生分位比較的離線優先 PWA（Progressive Web App）。

> 輸入 HKDSE 成績，即時按各校官網計分規則計算加權分，並與 2026 年收生的上四分位（UQ）、中位數（M）、下四分位（LQ）作直觀比較。

© 2026 RTKG

---

## 在线使用 / 下载

- **在线使用（GitHub Pages）**：<https://qrltu.github.io/MyJupasCalc/>
- **源码仓库**：<https://github.com/qrltu/MyJupasCalc>
- **2026 收生分数 PDF**（每份均提供服务器与 GitHub 两个下载源，App 内「各校」页签可直接下载）：
  - GitHub raw 直链前缀：`https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/`
  - 文件：`hku.pdf`、`cuhk.pdf`、`cuhk_interview.pdf`、`hkust.pdf`、`polyu.pdf`、`cityu.pdf`
- **JUPAS 官方日历订阅**：`webcal://www.jupas.edu.hk/tc/calendar/common/subscribe-JUPAS-Calendar.ics`（App「日历」页签内可加入系统日历 / 下载 `.ics`）

---

## 功能

- **五校精確計分**：HKU / CUHK / HKUST / PolyU / CityU，按各校官網計算器逐專業加權計分，計算過程可查閱（科目、點數、權重、加權分、計入與否）。
- **收生分位比較**：以官網／官方 PDF 為準的 2026 UQ / 中位 / LQ，與你的分數即時對比。
- **276 個專業**：五校全部 JUPAS 專業內置，離線可用。
- **成績雙輸入**：等級制（5\*\* / 5\* / 5 / 4 …）與分數制（5\*\*=8.5、5\*=7、5=5.5）自由切換；核心四科 + 最多三科選修。
- **志願管理**：Band A–E 志願排序、增刪與防誤觸確認。
- **收藏 / 忽略**：收藏專業優先顯示，忽略專業置底；均可撤回。
- **日曆**：內置 JUPAS 官方日程與 2027 DSE 考試重要日期，7 日內事件醒目顯示剩餘天數，可忽略無關日程；支援加入系統日曆與下載 `.ics`。
- **收生分数 PDF**：各校 2026 收生成績 PDF，提供服务器与 GitHub 两个下载源。
- **個人化**：比較底色、志願 Band 配色自訂；繁體中文 / English / 简体中文三語；淺色 / 深色 / 跟隨系統。
- **資料備份轉移**：設定頁一鍵匯出 / 匯入 JSON，完整保存顏色、成績、志願、收藏／忽略、語言與外觀。
- **跨平台**：適用 iPhone / iPad / Mac / Windows 的 Safari / Chrome / Edge；可加入主畫面，圖示跟隨品牌 Logo。

## 技術概覽

- 純靜態站點，無後端；資料全部內置於 JS 檔案。
- Service Worker 離線快取（`sw.js`），Manifest 支援安裝（`manifest.json`）。
- 主要檔案：

| 檔案 | 用途 |
|---|---|
| `index.html` | 頁面結構與頁签 |
| `styles.css` | 樣式、主題、響應式 |
| `app.js` | 狀態管理、渲染、計分過程、備份導入導出 |
| `engine.js` / `hku_engine.js` | 五校計分引擎（HKU 引擎源自官網策略） |
| `data.js` / `data_i18n.js` / `data_programs.js` | 專業資料、三語翻譯、官網簡介 |
| `calendar.js` / `jupas-calendar.ics` | JUPAS 與 DSE 日程 |
| `i18n.js` | 三語字典、主題切換 |
| `pdf/` | 各校 2026 收生分数 PDF |

## 本地運行

```bash
cd jupas-pwa
python3 -m http.server 3000
# 瀏覽器開啟 http://localhost:3000
```

> Service Worker 需透過 HTTP(S) 提供，`file://` 直接開啟將無法離線快取。

## 部署

詳見 [DEPLOY.md](./DEPLOY.md)。使用 GitHub Pages 時，將倉庫根目錄指向本專案目錄（或設定 `/jupas-pwa` 為发布目錄）。

## 資料來源

- 各校官方 JUPAS 收生分數 PDF（見 `pdf/`）。
- [JUPAS 官方重要日程](https://www.jupas.edu.hk/tc/calendar/common/subscribe-JUPAS-Calendar.ics)。
- [香港考試及評核局 — 2027 HKDSE 重要日期](https://hkeaa.edu.hk/tc/hkdse/event_timetable/)（考試日期均為暫定，以考評局公布為準）。

## 授權

見 [LICENSE](./LICENSE)。
