# 0.28.0.28

- 插畫文件明確使用頁面編輯器承載正文，筆跡仍由獨立 overlay/frame 繪製，修正 DocMode 整合與編輯器型別判斷。

---

# 0.28.0.27

- 切換 Pen／Eraser 時，右側選項自動切換為筆畫粗細／橡皮擦範圍，兩者分別保存。
- 插畫與手機無界模式共用橡皮擦尺寸；選取的範圍同時影響提示與實際擦除判定，S Pen 側鍵切換也會同步。
- 修復 Android 啟動崩潰：`URL.canParse` 於舊版 System WebView 補 polyfill。
- 修復本機索引 `indexSearch` 把 `limit: Infinity` 送成超大值導致「search window exceeds 10000」反覆重試、畫面卡住／ANR。

---

# 0.28.0.26

- 完整包含 S Pen 垂直畫線誤判捲動、側鍵事件去重與短按／長按擦除修正。
- 補上 Chromium 標準第二按鈕位元的 S Pen 側鍵辨識，網頁預覽及連續按住移動時也能保持正確擦除狀態。
- 防誤觸及插畫文字鎖定皆維持預設關閉。

---

# 0.28.0.25

- 修復 S Pen 上下畫線被當作捲動：畫筆與橡皮擦在落筆前即停用瀏覽器原生拖曳，手指仍可拖曳捲動頁面。
- 修復 S Pen 側鍵無反應：接收 Android 懸浮／按鈕 MotionEvent 與鍵盤事件，合併重複回報，並移除重複傳遞至前端的路徑。
- 修復按住側鍵擦除時，筆尖接觸／抬起提前切回畫筆；現在持續擦除直到側鍵放開。
- Android 原生防誤觸同步遵循設定開關，預設關閉；插畫文字鎖定仍預設關閉。

---

# 0.28.0.22

- 新增可設定的「防誤觸」與「插畫模式鎖定文字」，兩者預設關閉，桌面與手機的畫筆設定皆可調整並保存。
- 插畫工具列新增文字鎖定快捷開關；解除鎖定後自動切換文字／捲動工具，可直接編輯標題與內文，選取畫筆即可繼續手寫。
- 防誤觸啟用時，書寫中及抬筆後短暫阻擋手掌觸控；避免其他手指的移動或抬起事件中斷筆畫。

---

# 0.28.0.23

- 修復雲端／自架工作區「移到垃圾桶」確認後一直轉圈：舊版伺服器（無 `space:doc-lifecycle`）不再無限等待，逾時後改回本地標記並可完成刪除

---

# 0.28.0.22

- 插畫模式橡皮擦與筆刷一樣：預設「僅手指捲動」時可用手指滑動頁面；擦除改以觸控筆／滑鼠進行
- 插畫模式可選「鎖定文字」：避免誤觸編輯正文；關閉時「編輯文字／捲動」工具可改文字
- 新增可關閉的「防手掌誤觸」設定（預設關閉）

---

# 0.28.0.21

- 修復啟動白屏：Web、手機網頁與 Android 的分頁標題元件改在工作區服務範圍內掛載，避免啟動時發生 `NotificationCountService not found`；保留文件標題與未讀通知數。

---

# 0.28.0.20

- Android／原生預設雲端改回 **AFFiNE Cloud**（`https://app.affine.pro`）；私人自架 `affine.wastebase.xyz` 不再內建，僅在設定手動新增伺服器

---

# 0.28.0.19

- 公開／分享頁底部品牌：文案改為「StrawNote GitHub」、連結統一 `https://github.com/StrawCoding/StrawNote`（`STRAWNOTE_GITHUB_URL`）

---

# 0.28.0.18

- 產品「官方網站」連結改為 GitHub Pages 官網 `https://strawcoding.github.io/StrawNoteWeb/`（StrawNoteWeb 行銷站上線）

---

# 0.28.0.18

- 品牌：分頁標題全域同步 `DocumentTitle`（Web／Mobile）；favicon／apple-touch 自 `StrawNoteIcon.png` 重產；onboarding 標誌改稻草圖；修 en／hi／nb 殘留 AFFiNE 文案；新增 `scripts/audit-affine-user-branding.sh`

---

# 0.28.0.17

- 無界墨水工具列即時顯示（含遺漏的 helper 檔，修 v0.28.0.16 建置）

---

# 0.28.0.16

- 修復無界墨水工具列**延遲出現**：切到無界即顯示 StylusInkToolbar，不再等 GfxController 就緒才掛載（Gfx 就緒後再同步工具）

---

# 0.28.0.15

- Edgeless 橡皮擦預設**不刪除畫布上的筆記卡片**（`affine:note`／MD 區塊），仍可擦除筆畫、形狀、框架等畫布元件

---

# 0.28.0.14

- 修復 Edgeless／畫布 S Pen **斷觸**：描線中不再重複 `setTool(Brush)` 重開筆開筆畫；僅在橡皮擦提示離開時才還原畫筆
- 插畫 mode：**手指不再誤觸編輯文字**（標題與區塊 `pointer-events: none`）；關閉 fingerPanOnly 時手指可在 brush 描線，仍不會進文字編

---

# 0.28.0.13

- Android 無界（Edgeless）：掛載與插畫相同的 `StylusInkToolbar`（筆／橡皮／手掌＋色票／線寬），同步 Gfx 工具並隱藏原生底部 BlockSuite 工具列；修正唯讀邏輯（無界不再被鍵盤工具列旗標誤鎖、插畫維持可編輯）

---

# 0.28.0.12

- Android：有新版本時彈出更新提示，按鈕「下次提醒／忽略／前往更新」（對照 Play／`app-update.json`）

---

# 0.28.0.11

- 修復 online／雲端同步：StrawNote `a.b.c.d` 四段版本被伺服器 semver 判為無效（UNSUPPORTED_CLIENT_VERSION），導致「實時同步連線失敗」。協議端改送 `a.b.c`，後端／自架映像亦正規化四段版本

---

# 0.28.0.10

- 修復 online／雲端同步：self-host CORS 允許私網 `http://192.168.x.x:18080`（yarn:dev LAN）Origin；dev proxy 剝除 Origin，避免 WebSocket 被擋導致雲端失敗

---

# 0.28.0.9

- 修復插畫 mode：**Web 可滑動**（brush 層改 `touch-action: pan-y`，不再整頁鎖死）；**Android S Pen 可畫**（不再把 WebView 誤報的 stylus bit 當擦除、原生端停用 web 側鍵雙橋以免工具卡在橡皮擦）

---

# 0.28.0.8

- 內部測試累積更新（請改裝此版）：插畫 S Pen 不誤滑、橡皮擦滑動、icon／色票工具列、與 Edgeless 共用 S Pen 模組、**Web 側鍵可用**（0.28.0.3–0.28.0.7）

---

# 0.28.0.7

- Web 修復 S Pen 側鍵：新增 `retainStylusButtonBridge`，以 PointerEvent（hover／筆管）合成 `strawnote:spen-button`（不再只靠 Android Capacitor）；插畫同步用 `stylusToolIntent` 處理筆管／橡皮擦尖

---

# 0.28.0.6

- 插畫／Edgeless 共用 S Pen 與墨水模組：`SpenEraserSession`、色票／線寬／`StylusInkToolbar`、palm／fingerPan 規則統一；行為以單元測試＋插畫 e2e 守門，Edgeless 仍用 BlockSuite 工具列但側鍵／prefs 同源

---

# 0.28.0.5

- 插畫 mode：S Pen 畫筆不再被誤判成頁面滑動（brush/eraser `touch-action: none`＋書寫時鎖 viewport）；橡皮擦手指滑動擦除不受 palm-reject 擋下；顏色改預設色票＋「＋」新增 HEX／取色；工具列改 Pen／Eraser／Hand icon，線寬改粗細條

---
