# 部署說明（GitHub Pages）

本專案為純靜態 PWA，可直接部署到 GitHub Pages 或任何靜態託管服務。

## 一、準備（本次已完成）

- [x] `README.md`、`LICENSE`、`.gitignore`
- [x] `manifest.json`、`sw.js`（PWA 必備）
- [x] `pdf/` 收生分數 PDF 已備妥
- [x] App 內 PDF 雙下載源框架（`PDF_SOURCES`），GitHub 源預留占位

## 二、部署結果（已完成 · 2026-11-30）

> 本專案已用 token 完成部署，以下為實際上線資訊。

- **倉庫**：<https://github.com/qrltu/MyJupasCalc>（public）
- **線上使用方法（GitHub Pages）**：<https://qrltu.github.io/MyJupasCalc/>
- **首頁分支 / 目錄**：`main` / `/ (root)`
- **PDF GitHub 下載源前綴**（已填入 `app.js` 的 `PDF_SOURCES.github.base`）：
  `https://raw.githubusercontent.com/qrltu/MyJupasCalc/main/pdf/`
- **部署驗證**：Pages 狀態 `built`，站點與全部靜態資源（JS / manifest / 圖示 / PDF）HTTP 200；線上 `app.js` 與本地 MD5 一致。

## 二之一、Token 後的操作步驟（留作日後重建参考）

1. **建立倉庫**（若尚未建立）
   ```bash
   gh repo create <repo-name> --public --source=. --remote=origin
   ```
   或使用既有倉庫：
   ```bash
   git remote add origin https://github.com/<user>/<repo>.git
   ```

2. **確認发布目錄**：本專案根目錄即為站點根目錄（含 `index.html`）。
   若倉庫還包含其他資料夾，可在 GitHub Pages 設定中選擇 `/jupas-pwa` 作為发布目錄。

3. **填入 GitHub PDF 下载源**：部署完成後，編輯 `app.js` 頂部的 `PDF_SOURCES.github.base`，填入 raw 連結前綴，例如：
   ```js
   github: {
     label: 'GitHub', labelEn: 'GitHub',
     base: 'https://raw.githubusercontent.com/<user>/<repo>/<branch>/pdf/'
   }
   ```
   填妥後 App 內每個 PDF 會同時顯示「服务器」與「GitHub」兩個下載按鈕。

4. **啟用 GitHub Pages**
   - 進入倉庫 **Settings → Pages**
   - Source 選擇 `Deploy from a branch`，分支選 `main`、目錄選 `/ (root)`（或 `/jupas-pwa`）
   - 儲存後等待部署完成，得到網址 `https://<user>.github.io/<repo>/`

5. **推送**
   ```bash
   git add .
   git commit -m "Release MyJupasCalc v1.5.35"
   git branch -M main
   git push -u origin main
   ```

## 三、雙下載連結

App 內每個 PDF 提供兩個來源，供使用者依需求選擇：

| 來源 | 說明 | 設定位置 |
|---|---|---|
| 服务器 | 現有服务器上的 PDF（快速、離線包內） | `PDF_SOURCES.server.base`（預設 `pdf/`） |
| GitHub | GitHub 倉庫備份（永久、版本可控） | `PDF_SOURCES.github.base`（待上線後填入） |

> 若 `github.base` 為空，GitHub 按鈕會自動隱藏，不影響現有功能。

## 四、注意事項

- Service Worker 會快取舊資源；每次更新務必同步提升 `sw.js` 的 `CACHE` 版本號與 `ASSETS` 清單，並更新 `index.html` / `i18n.js` / `manifest.json` 的版本字串。
- PDF 屬第三方官方資料，授權說明見 `LICENSE` 註記。
- 2027 DSE 考試日期均為暫定，以考評局最終公布為準。
