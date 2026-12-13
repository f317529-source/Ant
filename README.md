# AntLog 蟻誌 V2.0 — 升級測試版

保留原 Firebase project `ant-8f3d8`、Authentication 與 Firestore `users/{uid}/colonies/{id}`。既有欄位 `initial`、`logs` 和 ID 保留；新欄位為 status、feedEvery、waterEvery。無須遷移、刪除資料或重建會員。照片採私人子集合。公開資料另外存放，不會自動公開原本紀錄。

## 升級順序（不要先清除網站資料）
1. 在舊網站登入，設定 → 匯出 JSON，保存原有資料；若使用本機試用，也應分別備份。備份不含會員密碼。將 GitHub V1 原碼另行下載或記下 commit。
2. Firebase → Firestore → 規則：https://console.firebase.google.com/project/ant-8f3d8/firestore/rules 。以本 ZIP 中 `firestore.rules` 全文取代原規則，發布。規則仍相容 V1。**上傳規則檔到 GitHub 不會自動發布。**
3. GitHub https://github.com/f317529-source/Ant → Add file → Upload files。解壓縮後將全部檔案上傳至儲存庫根目錄，覆蓋同名檔案，Commit changes。`config.js` 已使用使用者提供的正確 Firebase Web 設定。不要上傳任何服務帳戶私密金鑰。
4. GitHub Pages 或已連線的 Cloudflare Pages 自動部署。使用原網址或已啟用的 pages.dev 網址，首次更新可能仍受 V1 Service Worker 影響：按 Ctrl+F5；若仍舊版，在 F12 → Application → Service Workers → Unregister，重新整理。**不要按 Clear site data**（本機試用資料可能消失）。V2 使用版本化 JS，新的 Service Worker 不快取 HTML/JS/config，會刪除 V1 網站快取。V2 不提供離線殼層。
5. 使用舊帳號登入，確認資料仍在。若換網域，Firebase Authentication → Settings → Authorized domains 新增實際新網域（不加 https 或路徑）。雲端資料跨網域保留，本機試用資料則依網域隔離。

## 站長權限（必須手動設定一次）
Authentication → Users，找到你自己的帳號並複製 UID（也可在 V2 設定頁查看）。Firestore → Data → Start collection：集合 ID `admins`，文件 ID 貼上你的 UID，欄位 `enabled`，類型 Boolean，值 true。儲存後登出再登入，才會出現「站長」。規則禁止用戶自行寫入 admins，站長也無法透過網站讀取其他人的私人蟻群。
後台可處理意見、檢舉、撤下公開日誌／婚飛、管理物種新增和刪除。Authentication 帳號停權／刪除、全站私人資料統計、公告、站長伺服器端管理未包含，需透過 Firebase 控制台或安全後端另外做。

## 功能說明及免費策略
- 餵食及補水週期預設 0（關閉），各窩編輯時設定。網站開啟後顯示待辦，不是關閉網站後的背景推播。若沒有相關紀錄，從入手日期起算。
- 繁殖時間軸由手動事件紀錄產卵、幼蟲、結蛹、羽化；不自動推估出生。換巢會更新巢型並保留紀錄。批次餵食逐窩寫入，若中途失敗會告知已完成數量。
- 物種資料庫為待核對俗名索引及站長自建條目，不是經科學查證的完整物種百科。
- QR 使用 CDN 的 qrcodejs 1.0.0，須網路；掃描網址後登入本人帳號才可看私人蟻群。網址更換後舊 QR 仍指向舊站。
- 婚飛地圖是台灣縣市概略位置示意，最多近期 100 筆，不蒐集 GPS；資料由使用者自行回報，未經驗證。
- 社群需登入；公開日誌為手動撰寫文字，個人主頁暱稱及簡介、追蹤、單篇按讚／留言。社群讀取有筆數上限，追蹤頁從近期 30 篇篩選，不是完整無限分頁。未做即時聊天、通知、反垃圾訊息伺服器。刪除貼文後留言與讚的子集合會被規則隱藏，但未自動清除；需要站長日後清理。
- 相簿不使用 Firebase Storage，改以 Firestore 私人子集合儲存 JPEG 縮圖，長邊最多 900px、Base64 字串最多 180000 字元，介面每窩最多 30 張；不保留原始畫質。這是小規模測試折衷，並非無限免費儲存。免費配額用完功能可能中斷；照片數量上限為介面限制，不是伺服器防濫用限制。
- 備份含私人蟻群與相簿，V1 JSON 亦可匯入。同 ID 不覆蓋，不包含登入密碼、公開社群或追蹤資料。還原為逐筆寫入，失敗可能部分完成，不能視為完整交易；相簿寫入失敗需手動補回。
- V1 單窩 logs 陣列仍保留，交易合併不同紀錄 ID 以減少同步覆蓋風險；每窩受 Firestore 1 MiB 文件上限，同欄位同時修改仍可能最後寫入者勝出。大量使用需另做資料遷移、分頁、反濫用、App Check、費用配額與正式安全審核。備份含私人內容，請自行安全保管。

## 發布前驗收（尚未完成）
JavaScript 語法檢查通過。環境的 Chromium 拒絕本機／隔離測試網址，因此未能做瀏覽器操作驗證；未連線你的 Firebase、未用 Emulator 驗證 Rules。不可把本 ZIP 視為已經正式部署或通過安全審查。
- 電腦、Android、iPhone：登入同帳號，檢查既有資料、建立蟻群、編輯、繁殖、批次餵食、相簿、備份。
- 兩個獨立帳號：確認無法互讀私人蟻群與照片；正常帳號不能寫 admins、物種或管理他人公開內容。
- 發表公開日誌、追蹤、留言、按讚、婚飛與檢舉；用站長帳號處理，再確認普通帳號無法管理。
- 手機底部選單可橫向滑動；確認 QR 掃描、PWA 更新、日曆、明暗模式。
- 免費方案使用量：https://console.firebase.google.com/project/ant-8f3d8/firestore/usage 。先限少量測試會員，不要大量開放。

## 本機試用
在解壓目錄執行 `python -m http.server 8000`，瀏覽器開啟 http://localhost:8000 並點選本機試用。不會寫入雲端；社群需雲端帳號。請勿用 file:// 直接開啟 ES Module。
