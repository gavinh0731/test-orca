# System Analysis

- Task ID: TASK-0001
- Requirement version: v1（已核准；來源：`docs/tasks/TASK-0001/01-requirement.md` v1、`approval-log.md` entry 001）
- Analysis version: v1
- State: DRAFT

## 1. Current System Behavior

Orca 為單一靜態 HTML 檔（`index.html`）的番茄鐘／待辦應用，樣式內嵌於 `<style>`（`index.html:7-335`），無外部資源、無建置流程（`icm/system-map/INTERFACES.md:57-70`、`icm/knowledge/testing-standards.md:1-4`）。

主題色透過 CSS 自訂屬性 `--accent` 實作：

- 專注模式（`:root`）：`--accent: #d95030`（磚紅）、`--accent-soft: #fdeee9`（`index.html:8-19`）。
- 休息模式（`body[data-mode="break"]`）：`--accent: #2e8b74`（綠）、`--accent-soft: #e9f4f0`（`index.html:20-23`）。
- 模式由 JS `setMode()` 寫入 `document.body.dataset.mode`（`index.html:636-644`），初始化寫入 `focus`（`index.html:831`）；模式不持久化（`icm/system-map/INTERFACES.md:27`）。

`var(--accent)` 目前被以下**按鈕**使用（全部為白字 `#fff`）：

| 按鈕選擇器 | 使用位置 | 證據 |
|---|---|---|
| `.mode-switch button.active`（模式切換選中項） | `background: var(--accent); color: #fff;` | `index.html:87-91`；HTML `index.html:354-357` |
| `.btn-primary`（`#toggleBtn`：▶ 開始／⏸ 暫停／▶ 繼續） | `background: var(--accent); color: #fff;` | `index.html:141-151`；HTML `index.html:374` |
| `.btn-add`（表單送出「新增」） | `background: var(--accent); color: #fff;` | `index.html:188-197`；HTML `index.html:390` |
| `.task.current .play-btn`（目前任務的播放按鈕） | `background: var(--accent); border-color: var(--accent); color: #fff;` | `index.html:225-229`；動態生成於 `index.html:752-753` |
| `#toastAction`（Toast 動作按鈕，例如「標記完成」） | `background: var(--accent); color: #fff;` | `index.html:310-319`、`index.html:406`；僅在 `finish()` 提供動作時顯示（`index.html:675-685`、`index.html:561-570`） |

此外 `var(--accent)` 亦被以下**非按鈕或次要按鈕狀態**使用：

- 進度圓環 `#ringProgress` 的 `stroke`（`index.html:99-104`）。
- 輸入框聚焦邊框 `#taskInput:focus`（`index.html:187`）。
- 非目前任務 `.play-btn:hover` 的邊框與文字色（`index.html:224`）。
- 待辦核取方塊 `accent-color`（`index.html:238-244`）。
- `--accent-soft` 用於 `.task.current` 列底色（`index.html:209`）。

既有次要按鈕樣式不依賴 `--accent`：`.btn-ghost`（`index.html:153-162`）、`.del-btn`（`index.html:258-271`）、`.btn-clear`（`index.html:279-286`）、非 current 的 `.play-btn` 預設樣式（`index.html:210-223`）、`#toastClose`（`index.html:320-326`）。全域停用樣式為 `button:disabled { opacity: 0.45; }`（`index.html:33`）。

## 2. Target Behavior

依已核准需求 v1 與假設 A1–A4：

- 專注模式與休息模式下，下列**主題色按鈕**改為近黑背景 `#1a1a1a`、白字 `#ffffff`：
  - `.btn-primary`
  - `.btn-add`
  - `.mode-switch button.active`
  - `.task.current .play-btn`
- 上述按鈕不再隨 `body[data-mode]` 在磚紅／綠之間切換；兩個模式皆呈現黑色。
- 非按鈕 accent 元素維持原樣：進度圓環、核取方塊 `accent-color`、`.task.current` 列底色（`--accent-soft`）、`#taskInput:focus` 邊框、`.play-btn:hover` 文字／邊框色。
- 次要按鈕維持原樣：`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`。
- 不改 HTML 結構、class/id、JavaScript 行為或資料格式；僅修改 `index.html` 內 CSS。
- 按鈕的既有 hover／transition／`:disabled` 行為維持（見 §8 關於 hover 可見度的觀察）。

## 3. Business Rules

- BR-1：`--accent` 同時服務按鈕與非按鈕視覺元素；因非按鈕元素須維持原色（A1），不可單純把 `--accent` 改為黑色，必須讓受影響按鈕使用獨立於模式 accent 的黑色樣式（實作方式由架構階段決定）。
- BR-2：按鈕改色不得改變任何功能邏輯或事件綁定（`index.html:697-706`、`index.html:790-828`）；所有狀態文字（`▶ 開始`／`⏸ 暫停`／`▶ 繼續`，`index.html:597-603`）與模式切換（`index.html:604-605`）必須不變。
- BR-3：模式切換仍須透過 `body[data-mode]` 驅動非按鈕 accent（圓環、列底色、checkbox、輸入框 focus）之顏色變化，即 `SMOKE-03`「強調色／主題透過 `body[data-mode]` 變更」仍須成立（`icm/pipeline/04_validation/references/manual-test-checklist.md:11`）。
- BR-4：按鈕文字維持白色；實際對比度見 §5 NFR-2。
- BR-5：修改範圍僅限 `index.html`；不得新增檔案、依賴或網路請求（A1、需求 v1 §5）。

## 4. Functional Requirements

- FR-1：`.btn-primary` 在專注與休息模式皆以 `#1a1a1a` 為背景、白色文字，顯示於 `#toggleBtn`（`index.html:374`）。
- FR-2：`.btn-add` 在專注與休息模式皆以 `#1a1a1a` 為背景、白色文字，顯示於 `#addForm` 送出按鈕（`index.html:390`）。
- FR-3：`.mode-switch button.active` 在專注與休息模式皆以 `#1a1a1a` 為背景、白色文字；未選中按鈕維持既有樣式（透明背景、`--muted` 文字，`index.html:77-86`）。
- FR-4：`.task.current .play-btn` 在專注與休息模式皆以 `#1a1a1a` 為背景與邊框、白色文字；非 current `.play-btn` 維持既有樣式（`index.html:210-223`）。
- FR-5：非按鈕 accent 元素（`#ringProgress`、`#taskInput:focus`、checkbox `accent-color`、`.task.current` `--accent-soft` 底色、`.play-btn:hover` 邊框與文字）於兩模式維持既有顏色（focus `#d95030`／`#fdeee9`；break `#2e8b74`／`#e9f4f0`）。
- FR-6：次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`）樣式不變。
- FR-7：HTML 標記、DOM id、class 名稱、JavaScript 與 localStorage 契約不變（`icm/system-map/INTERFACES.md:7-55`）。
- FR-8：未列入核准列舉範圍但同為主題色按鈕的 `#toastAction`，其處理方式尚未經核准（見 OQ-1）；分析階段不預先決定。

## 5. Non-functional Requirements

- NFR-1（相容性）：維持純靜態單檔、`file://` 可直接開啟、無外部請求；不使用新瀏覽器 API（`icm/knowledge/testing-standards.md:19-23`、`icm/system-map/INTERFACES.md:68-70`）。
- NFR-2（可讀性／對比）：白字 `#ffffff` 對 `#1a1a1a` 的對比度約 17.4:1，高於 WCAG 2.1 AA（4.5:1）與 AAA（7:1）。既有白字對 `#d95030` 約 4.0:1、對 `#2e8b74` 約 4.0:1；改黑後對比提升，無可讀性退化。
- NFR-3（版面）：變更不得影響版面、響應式斷點（`index.html:329-334`）或造成裁切（`THEME-01`）。
- NFR-4（效能）：僅 CSS 變更，不增加執行期成本或額外計算。
- NFR-5（可維護性）：保留既有 CSS class 與變數命名慣例；不引入與現有風格不一致的技術（`icm/knowledge/coding-standards.md:1-5`、`index.html:7-335`）。
- NFR-6（無障礙）：既有 `transition` 動畫保持不變；系統未定義自訂 `:focus-visible` 樣式，本次不新增（見 §8、OQ 觀察）。

## 6. Affected Components

| Component | Current behavior | Required change | Evidence |
|---|---|---|---|
| `ui-shell`（主題與按鈕 CSS） | `--accent` 依模式切換；四類按鈕背景／邊框用 `var(--accent)` | 四類按鈕改固定 `#1a1a1a` 背景（與 `.task.current .play-btn` 邊框）、白字；非按鈕保持 `var(--accent)` | `index.html:8-23`、`87-91`、`141-151`、`188-197`、`225-229`；`icm/system-map/COMPONENTS/ui-shell.md:30-53` |
| `.mode-switch button.active` | 專注磚紅／休息綠底白字 | 兩模式皆黑底白字；未選中項不變 | `index.html:69-91`、`354-357`、`604-605` |
| `.btn-primary`（`#toggleBtn`） | 專注磚紅／休息綠底白字；hover `filter: brightness(1.07)` | 不隨模式變色，固定黑底白字；保留 hover/transition | `index.html:141-152`、`374`、`597-603`、`697` |
| `.btn-add` | 專注磚紅／休息綠底白字；hover `brightness(1.07)` | 同上 | `index.html:188-198`、`390`、`812-821` |
| `.task.current .play-btn` | 目前任務列內以 `var(--accent)` 為背景與邊框、白字 | 黑底黑邊白字；非 current `.play-btn` 及其 hover 不變 | `index.html:210-229`、`741-753`、`772-777` |
| `.task.current`（`--accent-soft`） | 依模式淺紅／淺綠列底色 | 不變 | `index.html:10`、`22`、`209` |
| `#ringProgress` 圓環 | 依模式 `stroke: var(--accent)` | 不變 | `index.html:99-104`、`359-363` |
| `#taskInput:focus` | 邊框 `var(--accent)` | 不變 | `index.html:187` |
| checkbox `accent-color` | 依模式 `var(--accent)` | 不變 | `index.html:238-244`、`755` |
| `#toastAction` | `background: var(--accent)` 白字（Toast 內動作按鈕，例如「標記完成」） | 未列入核准範圍與假設；待 OQ-1 決定 | `index.html:310-319`、`406`、`675-685` |
| `.btn-ghost` / `.btn-clear` / `.del-btn` / `#toastClose` | 次要按鈕，非 accent 底色 | 不變 | `index.html:153-162`、`258-286`、`320-326`、`373-375`、`397`、`407` |
| `timer-engine`（JS） | 模式切換寫 `body[data-mode]`、更新文字與圓環 | 無行為變更；僅其視覺輸出（按鈕）因 CSS 改變 | `index.html:592-607`、`636-644`、`831` |
| `todo-list`（JS／DOM） | 動態產生 `.task.current .play-btn` 等 | 無結構／行為變更 | `index.html:735-770`、`772-810` |
| `persistence` / `audio-cue` / `toast` | 儲存、音效、Toast 行為 | 無變更（`#toastAction` 顏色除外，若 OQ-1 納入） | `index.html:455-473`、`528-558`、`561-585`；`icm/system-map/COMPONENTS/ui-shell.md:52-53` |
| `icm/system-map` 文件 | `CHANGE-IMPACT.md §6` 要求樣式變更後重新驗證引用、更新 `ui-shell` 卡片與日期／提交並重建索引／連結 | 與「僅修改 `index.html`」之核准範圍存在張力；見 OQ-2 | `icm/system-map/CHANGE-IMPACT.md:9-13`、`67-75`；`icm/system-map/COMPONENTS/ui-shell.md:1-10` |

## 7. Data / API / Integration Impact

- 無 API、無後端、無資料庫、無背景工作、無權限系統（`icm/system-map/INTERFACES.md:57-70`）。
- `localStorage` 鍵與 schema（`tasks`、`currentId`、`focusCount`）不變（`index.html:420-473`；`icm/system-map/INTERFACES.md:7-30`）。
- DOM id／class 契約不變（`index.html:429-449`；`icm/system-map/INTERFACES.md:32-55`）。
- 外部整合僅瀏覽器本身（`localStorage`、WebAudio、`document.title`、DOM 事件）；本次皆不受影響。
- 系統地圖文件影響：`CHANGE-IMPACT.md §6` 指定主題變更需檢視 `ui-shell`、`timer-engine` 及 `INTERFACES.md §2`；是否需要更新文件取決於 OQ-2（範圍僅限 `index.html`）。

## 8. Edge Cases and Failure Scenarios

- **專注／休息模式變數耦合**：`--accent` 依 `body[data-mode]` 覆寫；若以修改 `--accent` 實作，會同時改變圓環、checkbox、列底色、輸入框 focus 與非 current `.play-btn:hover`，違反 A1。正確方向是讓四個目標按鈕使用獨立於模式的黑色值（架構決定）。
- **模式切換時的過渡**：`.btn-primary`/`.btn-add` 有 `transition: filter 0.15s, background 0.3s`（`index.html:150`、`196`）；`.mode-switch button` 有 `transition: all 0.2s`（`index.html:85`）。改為固定黑色後，模式切換不應在按鈕上出現殘留的紅／綠過渡，但圓環與列底色仍應正常過渡（`index.html:101`、`206`）。若架構階段沿用既有 transition 屬性，需確認無視覺閃色。
- **hover 回饋在近黑底上變弱**：既有 hover 為 `filter: brightness(1.07)`（`index.html:152`、`198`）；套用於 `#1a1a1a` 僅約變為 `#1c1c1c`，視覺差異極小。這是可用性觀察，不是已核准的行為變更；是否調整 hover 表現屬 OQ-3，分析不預先決定。
- **`.task.current .play-btn` 與 hover 規則優先序**：`.play-btn:hover`（特異性 0,2,0，`index.html:224`）低於 `.task.current .play-btn`（0,3,0，`index.html:225-229`），因此目前任務按鈕 hover 時仍維持 current 樣式；改黑後亦同。非 current `.play-btn:hover` 仍使用 `var(--accent)`，符合排除範圍。
- **未選中模式切換按鈕**：透明背景、`--muted` 文字（`index.html:77-86`）；只改 `.active`，不可誤改全部 `.mode-switch button`。
- **`:disabled`**：全域 `opacity: 0.45`（`index.html:33`）；目前四類目標按鈕無停用邏輯；僅 `#clearDoneBtn`（`.btn-clear`，不在範圍）會被停用（`index.html:768`）。即使未來停用，黑底白字經 45% 不透明度仍與既有行為一致。
- **長文字／圓形按鈕**：`#toggleBtn` 文字由 JS 變為「▶ 開始／⏸ 暫停／▶ 繼續」（`index.html:599-602`）；`.task.current .play-btn` 顯示 `●`（`index.html:753`）。改色不影響尺寸（`.btn-primary min-width:132px`，`index.html:149`；`.play-btn 30×30px`，`index.html:212-213`）。
- **Toast 上的 `#toastAction`**：背景為 `#2b2420`（`index.html:294`）；若改為 `#1a1a1a`，按鈕與 toast 底色明度接近，按鈕輪廓可能變得不明顯（白字仍可讀）。此元素未被核准範圍列舉，列為 OQ-1。
- **`#toastAction` 顯示條件**：預設 `display:none`（`index.html:406`），僅在專注完成且存在未完成目前任務時出現（`index.html:675-685`）；若納入範圍，驗證時需觸發此狀態或檢查 CSS。
- **鍵盤焦點**：四類按鈕無自訂 `:focus-visible`，依賴瀏覽器預設外框；由彩色改黑不應移除外框。既有設計未定義焦點樣式，變更不新增（可用性觀察，非需求）。
- **強制色彩模式／深色模式**：頁面無 `prefers-color-scheme` 或 `forced-colors` 規則；既有行為為淺色主題，本次不擴張範圍。
- **功能回歸風險**：純 CSS 變更若誤刪或改動選擇器，可能影響 JS 依賴的 class（`active`、`current`）之外觀或事件；需確認 HTML/JS diff 為零。
- **文件不一致（既有）**：`01-requirement.md:8` 標頭仍寫 `State: PENDING_REQUIREMENT_APPROVAL`，而 `approval-log.md` entry 001 已記載需求 v1 核准且狀態進入 `PENDING_ANALYSIS_APPROVAL`。分析階段不修改已核准文件，僅記錄現況。

## 9. Security / Permission Impact

- 無安全或權限影響：無輸入處理、無網路、無伺服器、無憑證或個資流程變更。
- 不新增外部資源或 inline script；維持既有以 `textContent` 插入任務文字之防注入機制（`index.html:761-762`）。
- 無需部署或生產環境操作。

## 10. Compatibility and Migration Impact

- 無資料遷移；`localStorage` 舊資料（含缺少 `tomatoes` 欄位）行為不變（`index.html:455-470`、`747-749`）。
- 無 HTML/JS 契約變更；瀏覽器相容性與現況相同（已使用 CSS 自訂屬性）。
- 視覺相容性：使用者將看到兩模式按鈕統一為黑色，模式區分僅剩圓環、列底色、checkbox、輸入框 focus 等非按鈕 accent；此為已核准的取捨（A1、A2）。
- 既有 `THEME-01` 檢查內容為版面（雙欄／單欄），不檢查色彩；`SMOKE-03` 檢查 `body[data-mode]` 主題仍會改變強調色（透過非按鈕元素成立）。
- 文件相容性：若未來更新 `icm/system-map`（OQ-2），需同步驗證日期與提交並重跑 `node _tools/index.mjs`／`links.mjs`（`icm/system-map/CHANGE-IMPACT.md:9-13`）。

## 11. Acceptance Criteria

- AC-1：Given 開啟 `index.html` 於專注模式，When 檢視 `.btn-primary`（`#toggleBtn`）、`.btn-add`、`.mode-switch button.active`、`.task.current .play-btn`，Then 四者 computed background-color 為 `rgb(26, 26, 26)`（`#1a1a1a`）、文字顏色為白色 `#ffffff`，且 `.task.current .play-btn` 邊框色為 `#1a1a1a`。
- AC-2：Given 切換至休息模式（點擊「休息」或「跳過」），When 檢視 AC-1 的四類按鈕，Then 其背景／邊框／文字仍為 `#1a1a1a`／`#1a1a1a`／`#ffffff`，不呈現 `#2e8b74` 綠色。
- AC-3：Given 分別處於專注與休息模式，When 檢視非按鈕 accent 元素，Then 圓環 `#ringProgress` stroke 分別為 `#d95030`／`#2e8b74`；checkbox `accent-color` 對應模式 accent；`.task.current` 底色為 `#fdeee9`／`#e9f4f0`；`#taskInput:focus` 邊框為對應模式 accent；非 current `.play-btn:hover` 的邊框與文字為對應模式 accent（皆與修改前一致）。
- AC-4：Given 檢視次要按鈕 `.btn-ghost`（重置／跳過）、`.btn-clear`（清除已完成）、`.del-btn`、非 current `.play-btn`、`#toastClose`，When 比較修改前後樣式，Then 無變更。
- AC-5：Given 執行 `SMOKE-02`、`SMOKE-03`、`TODO-01` 操作（開始／暫停／繼續／重置、模式切換／跳過、新增／勾選／刪除／清除已完成／設定與取消目前任務），When 操作各按鈕，Then 功能、文字與狀態更新與修改前一致，無 console 錯誤。
- AC-6：Given 於桌面寬度 >820px 與窄幅 ≤820px 檢視，When 執行 `THEME-01`，Then 版面（雙欄／單欄）不變且控制項未被裁切；執行 `REG-01`，Then 零外部網路請求、無 console 錯誤。
- AC-7：Given 白字 `#ffffff` 置於 `#1a1a1a` 背景，When 計算 WCAG 對比度，Then 對比度 ≥ 4.5:1（實測公式值約 17.4:1）。
- AC-8：Given 檢視 `git diff -- index.html`，When 審查變更，Then 僅 `<style>` 內 CSS 有變更；HTML 結構、DOM id/class、`<script>`、其他檔案均無變更。
- AC-9：Given 檢視 hover／transition／disabled 行為，When 滑過或操作目標按鈕，Then 既有 CSS transition 與 `:disabled` opacity 規則未被移除（hover 亮度差異之接受度見 OQ-3）。

## 12. Assumptions and Open Questions

### 已核准之假設（需求 v1，A1–A4 已由使用者接受）
- A1：範圍為所有「帶主題色的按鈕」依核准列舉（四類）改黑；非按鈕 accent 不變。
- A2：專注與休息模式按鈕主題皆改黑。
- A3：色值採 `#1a1a1a`（近黑），hover 提亮或降低亮度待實作決定；實際色值於需求核准時視為接受。
- A4：次要按鈕樣式不變。

### 分析確認之事實
- F-1：現有四類目標按鈕皆以 `var(--accent)` 著色且白字（`index.html:87-91`、`141-151`、`188-197`、`225-229`）。
- F-2：`--accent` 同時被多個非按鈕元素共用（`index.html:99-104`、`187`、`224`、`238-244`、`209`），不可直接改 `--accent`。
- F-3：`#1a1a1a` 與現有深色系（`--text: #26221f`，`index.html:13`；toast 底色 `#2b2420`，`index.html:294`）一致，無證據顯示 A3 色值不適用；白字對比約 17.4:1。
- F-4：倉庫無自動化測試框架；驗證依 `manual-test-checklist.md`（`icm/knowledge/testing-standards.md:1-4`）。

### 未決問題（需使用者決定，分析階段不代決）
- OQ-1：`#toastAction`（Toast 內的「標記完成」動作按鈕，`index.html:310-319`、`406`）目前同樣使用 `var(--accent)` 底色白字，但未列入需求 Q1 的選項列舉。應 (a) 一併改為 `#1a1a1a`（符合 A1「所有帶主題色的按鈕」的字面），或 (b) 維持跟隨模式 accent？若選 (a)，需注意其與 toast 底色 `#2b2420` 的對比輪廓。
- OQ-2：`icm/system-map/CHANGE-IMPACT.md §6` 要求主題變更後更新系統地圖卡片與驗證日期／提交；但已核准需求限定僅修改 `index.html`。是否允許工程／驗證階段更新 `icm/system-map` 文件，或將文件同步排除於本任務？
- OQ-3：近黑 `#1a1a1a` 套用現有 `filter: brightness(1.07)` hover 後，視覺變化極小（約 `#1c1c1c`）。是否維持既有 hover 規則（最小變更，推薦），或核准調整 hover 樣式以維持明顯回饋？

## 13. Risks and Recommendations

- R-1（中）誤改 `--accent` 導致非按鈕 accent 也變黑，違反 A1。建議：實作時以獨立 token 或明確選擇器覆寫四個目標按鈕，並用 AC-3 逐項核對兩模式。
- R-2（中）`#toastAction` 範圍模糊（OQ-1）可能造成實作與驗收認知不一致。建議：於核准分析時一併確認 OQ-1。
- R-3（低）hover 視覺回饋變弱（`brightness(1.07)` 對近黑幾乎無感）。建議：先維持最小變更，QA 於瀏覽器實測 hover；若使用者不接受再提變更请求。
- R-4（低）文件同步 vs 範圍限制（OQ-2）。建議：核准時明確決定是否允許更新 `icm/system-map`；若排除，於結案證據中揭露文件未同步。
- R-5（低）既有 `01-requirement.md` 標頭狀態欄未更新（與 approval-log 不一致）。建議：由需求接收於後續任務文件維護時更正，不屬於本次實作修改。
- R-6（低）回歸風險集中於 HTML/JS 被誤改或 console 錯誤。建議：以 `git diff -- index.html` 確認僅 CSS 變更，並執行 `SMOKE-01/02/03`、`THEME-01`、`TODO-01`、`REG-01`（依 `CHANGE-IMPACT.md §6`）。
- 建議測試集合：`THEME-01`、`SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`REG-01`，加上 AC-1～AC-9 之目視與 computed style 檢查；若 OQ-1 選 (a)，須另外觸發 toast 動作按鈕檢查。

## 14. Approval
- Version: v1
- Decision: Pending
- User approval reference / exact wording:
