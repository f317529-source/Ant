# AntLog 蟻誌 V1.0

## 本機試用
解壓縮後，在該資料夾開終端機執行 `python -m http.server 8000`，瀏覽器開啟 http://localhost:8000，選擇本機試用。不可直接以 file:// 開啟模組。試用資料只在該瀏覽器保存，不會自動移到雲端帳號。

## 正式多人網站
1. 到 https://console.firebase.google.com/ 建立專案，新增 Web App，將設定填到 config.js。
2. Authentication → Sign-in method 啟用 Email/Password 及 Google，設定支援信箱。
3. 建立 Cloud Firestore（Production mode），在 Rules 貼上 firestore.rules 並發布。不得使用公開讀寫規則。
4. 將本資料夾內檔案放在 GitHub repository 根目錄，Settings → Pages → Deploy from a branch → main / root。
5. 在 Firebase Authentication → Settings → Authorized domains 新增 GitHub Pages 的網域（例如 yourname.github.io）；本機測試如有需要加入 localhost。
6. 開啟 Pages 網址，以兩個測試帳號分別新增蟻群並確認彼此看不到資料；再用手機與電腦登入同一帳號測試同步。
7. 手機瀏覽器可從選單加入主畫面。實際安裝能力取決於瀏覽器。Firebase 設定不是秘密金鑰，安全性依靠 Rules；不要上傳服務帳號私鑰。

## 本版功能與限制
包含總覽、蟻群增刪改、觀察／餵食／補水／清潔／死亡／支出紀錄、工蟻歷史圖表、JSON 和 CSV 匯出、明暗模式、會員登入、PWA 基本殼層。未設定 Firebase 前不具備多人雲端登入。未實際連線測試 Firebase。照片、提醒、管理員後台、公開社群、匯入及紀錄編輯尚未實作。觀察記錄留白代表未知；統計總數僅加總已知數字。每窩紀錄目前存在同一 Firestore 文件，受 1 MiB 上限與同時編輯覆蓋風險影響；正式大量開放前應拆成子集合並加上交易／驗證、配額及備份。PWA 只快取本機網站檔案，不保證離線雲端寫入。
