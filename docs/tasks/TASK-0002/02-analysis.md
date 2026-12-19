# System Analysis

- Task ID: TASK-0002
- Requirement version: v1（已核准；來源：`docs/tasks/TASK-0002/01-requirement.md` v1、`docs/tasks/TASK-0002/approval-log.md` entry 002）
- Analysis version: v1
- State: DRAFT

## 1. Current System Behavior

Orca 為單一靜態 HTML 檔（`index.html`）的番茄鐘／待辦應用，樣式內嵌於 `<style>`（`index.html:7-336`），HTML 標記於 `index.html:338-409`，邏輯於 `<script>`（`index.html:411-837`），無建置流程、無外部資源（`icm/system-map/INTERFACES.md:57-70`）。

主題變數位於 `:root`（`index.html:8-20`）：

- `--accent: #d95030`（專注模式磚紅，`index.html:9`）
- `--accent-soft: #fdeee9`（`index.html:10`）
- `--btn-accent: #1a1a1a`（近黑，TASK-0001 新增，`index.html:11`）
- 其餘版面變數：`--bg: #faf7f4`（`:12`）、`--card: #ffffff`（`:13`）、`--text: #26221f`（`:14`）、`--muted: #8a8178`（`:15`）、`--border: #ece4dc`（`:16`）、`--ring-track: #f1e9e2`（`:17`）。

模式覆寫僅存在於 `body[data-mode="break"]`（`index.html:21-24`），只覆寫 `--accent: #2e8b74`（`:22`）與 `--accent-soft: #e9f4f0`（`:23`），**未覆寫 `--btn-accent`**，因此 `--btn-accent` 自 `:root` 繼承，於兩個模式皆為 `#1a1a1a`。模式由 JS `setMode()` 寫入 `document.body.dataset.mode`（`index.html:642`），初始寫入 `focus`（`index.html:832`）；模式狀態不持久化（`index.html:477`）。

目前 `--btn-accent` 的宣告與引用（`grep -n` 實查）：宣告 1 處（`index.html:11`），引用 5 處（`index.html:89、143、190、227、228`），**全部用於按鈕**：

| 按鈕選擇器 | 現況樣式 | HTML 位置 | 證據 |
|---|---|---|---|
| `.mode-switch button.active`（模式切換選中項） | `background: var(--btn-accent)`、`color: #fff`、`box-shadow: 0 2px 8px rgba(0,0,0,0.12)` | `#modeFocusBtn`／`#modeBreakBtn`（`index.html:356-357`），由 JS 切換 `.active`（`index.html:605-606`） | `index.html:88-92` |
| `.btn-primary`（`#toggleBtn`：▶ 開始／⏸ 暫停／▶ 繼續） | `background: var(--btn-accent)`、`color: #fff`、`transition: filter 0.15s, background 0.3s`、hover `filter: brightness(1.07)` | `index.html:375` | `index.html:142-153` |
| `.btn-add`（表單送出「新增」） | `background: var(--btn-accent)`、`color: #fff`、`transition: filter 0.15s, background 0.3s`、hover `filter: brightness(1.07)` | `index.html:391` | `index.html:189-199` |
| `.task.current .play-btn`（目前任務列上的圓形按鈕） | `background: var(--btn-accent)`、`border-color: var(--btn-accent)`、`color: #fff` | 由 JS 動態產生（`index.html:752-760`，`current` class 於 `:745`） | `index.html:226-230` |

因此**現況實際行為**為：專注與休息兩個模式下，上述四類按鈕皆為近黑 `#1a1a1a` 底、白字（`.task.current .play-btn` 邊框同色）。

其餘使用 `--accent`／`--accent-soft` 的元素（**非按鈕，或非按鈕主題**）現況：

| 元素 | 現況 | 證據 |
|---|---|---|
| `#ringProgress` 進度圓環 | `stroke: var(--accent)`（專注 `#d95030`／休息 `#2e8b74`），`transition: ... stroke 0.3s` | `index.html:100-105` |
| `#taskInput:focus` | `border-color: var(--accent)` | `index.html:188` |
| `.task.current` 任務列 | `background: var(--accent-soft)`（專注 `#fdeee9`／休息 `#e9f4f0`） | `index.html:210` |
| `.play-btn:hover`（非目前任務） | `border-color: var(--accent)`、`color: var(--accent)` | `index.html:225` |
| `.task-main input[type="checkbox"]` | `accent-color: var(--accent)` | `index.html:239-245` |
| `#toastAction`（Toast 內動作按鈕，如「標記完成」） | `background: var(--accent)`、`color: #fff`；預設 `display:none`，僅 `finish()` 提供動作時顯示 | `index.html:311-320`、`index.html:407`、`index.html:675-685`、`index.html:562-571` |

次要按鈕不依賴按鈕主題 token：`.btn-ghost`（`index.html:154-163`）、非 current `.play-btn`（`index.html:211-224`）、`.del-btn`（`index.html:259-272`，hover 為 `#c0392b`／`#fdecea`，與模式無關）、`.btn-clear`（`index.html:280-287`）、`#toastClose`（`index.html:321-327`）。全域停用樣式為 `button:disabled { cursor: default; opacity: 0.45; }`（`index.html:34`）；目前核准範圍內的四類目標按鈕**沒有任何停用邏輯**（唯一會被停用的是 `#clearDoneBtn`，`index.html:769`，不在範圍）。響應式斷點為 `@media (max-width: 820px)`（`index.html:330-335`）。

## 2. Target Behavior

依已核准需求 v1 與假設 A1–A4：

- 將 `:root` 的 `--btn-accent` 值由 `#1a1a1a` 改為紅色系 `#d95030`（沿用專注模式既有 accent，A2）；`body[data-mode="break"]` 不覆寫 `--btn-accent`，故**專注與休息模式的四類按鈕主題皆呈紅色 `#d95030`、白字**（A3）。
- 四類按鈕因共用同一 token（`index.html:89、143、190、227、228`），僅變更 token 值即同步生效；`.task.current .play-btn` 的背景與邊框同時為 `#d95030`。
- 按鈕文字仍為 `#fff`；既有 hover `filter: brightness(1.07)`、transition 與 `:disabled` 規則維持原樣。
- 非按鈕 accent 元素維持不變（A1、A4）：`#ringProgress`（專注 `#d95030`／休息 `#2e8b74`）、`--accent-soft`（`#fdeee9`／`#e9f4f0`）、`#taskInput:focus` 邊框、checkbox `accent-color`、非 current `.play-btn:hover`。
- 休息模式綠色 accent `#2e8b74` 維持不變（A4）；`body[data-mode]` 仍驅動上述非按鈕元素的顏色（`SMOKE-03` 契約成立）。
- 次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`）樣式不變（A4）。
- `#toastAction` 不在核准範圍內：仍為 `background: var(--accent)`，即專注模式 `#d95030`、休息模式 `#2e8b74`（見 OQ-2，與休息模式紅色按鈕不一致）。
- 不改 HTML 結構、DOM id／class、JavaScript 行為、`localStorage` 資料格式；修改檔僅 `index.html` 的 CSS。
- 視覺結果：專注模式按鈕紅色與圓環同色；休息模式按鈕紅色但圓環／列底色／checkbox／focus 邊框為綠色（依 A3／A4 核准之混合配色，見 OQ-3）。

## 3. Business Rules

- BR-1：按鈕主題色由單一 token `--btn-accent` 控制，且該 token 目前僅按鈕引用（`index.html:11、89、143、190、227、228`）；本任務以變更 token 值實作，不新增或改寫選擇器（最小變更）。
- BR-2：`--accent` 與 `--accent-soft` 的定義及所有非按鈕用途不得變更（A1、A4；`index.html:9-10、20-23、100-105、188、210、225、239-245`）。
- BR-3：`--btn-accent` 不得在 `body[data-mode="break"]` 覆寫；兩個模式按鈕同為紅色系（A3；`index.html:21-24`）。
- BR-4：休息模式綠色 accent `#2e8b74` 與非按鈕 accent 元素維持不變；`body[data-mode]` 仍須驅動強調色（A4；`icm/pipeline/04_validation/references/manual-test-checklist.md:11` `SMOKE-03`）。
- BR-5：次要按鈕樣式不變（A4）。
- BR-6：不得變更 HTML 標記、DOM id／class、`<script>` 邏輯、事件綁定、狀態文字（`▶ 開始`／`⏸ 暫停`／`▶ 繼續`，`index.html:597-604`）或 `localStorage` 契約（`index.html:420-473`、`index.html:455-473`）。
- BR-7：按鈕文字維持白色 `#ffffff`；對比度要求見 NFR-2 與 §13 R-1（與 A2 色值存在矛盾，需開放問題 OQ-1 決定，分析不代決）。
- BR-8：修改範圍僅限 `index.html` 的 `<style>` CSS；不得新增檔案、依賴或外部請求（需求 v1 §5、§9）。
- BR-9：既有 hover、transition、`:disabled` 規則不得移除（需求 v1 Q4 之精神；`index.html:34、151、153、197、199、225`）。

## 4. Functional Requirements

- FR-1：專注模式下 `.btn-primary`（`#toggleBtn`）、`.btn-add`（`#addForm` 送出按鈕）、`.mode-switch button.active`、`.task.current .play-btn` 的背景色為 `#d95030`、文字為 `#ffffff`；`.task.current .play-btn` 邊框亦為 `#d95030`（`index.html:88-92、142-153、189-199、226-230`）。
- FR-2：休息模式下上述四類按鈕仍為 `#d95030`／`#ffffff`／邊框 `#d95030`，不呈現 `#2e8b74`（A3）。
- FR-3：`body[data-mode="break"]` 僅覆寫 `--accent` 與 `--accent-soft`；`--btn-accent` 僅在 `:root` 定義一次（`index.html:11、21-24`）。
- FR-4：非按鈕 accent 元素維持兩模式原色：`#ringProgress` stroke `#d95030`／`#2e8b74`；`#taskInput:focus` 邊框同模式 accent；checkbox `accent-color` 同模式 accent；`.task.current` 底色 `#fdeee9`／`#e9f4f0`；非 current `.play-btn:hover` 邊框與文字為模式 accent（`index.html:100-105、188、210、225、239-245`）。
- FR-5：次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`）樣式不變（A4）。
- FR-6：`#toastAction` 依 TASK-0001 基線維持 `var(--accent)`（專注 `#d95030`、休息 `#2e8b74`）；其是否納入本任務見 OQ-2（未經核准不變更）。
- FR-7：HTML、DOM id／class、`<script>`、`localStorage` 鍵與資料結構不變（BR-6）。
- FR-8：按鈕的 hover（`brightness(1.07)`）、transition 與 `:disabled`（`opacity: 0.45`）規則保留（BR-9）。

## 5. Non-functional Requirements

- NFR-1（相容性）：維持純靜態單檔、`file://` 可直接開啟、無外部請求；不使用新瀏覽器 API、不新增 CSS 功能（`icm/knowledge/testing-standards.md:19-24`）。
- NFR-2（可讀性／對比）：需求 §2 與 §9 要求白字對主題底 ≥ 4.5:1（WCAG 2.x AA）。
  - 以 WCAG 2.x 相對亮度公式實算（`L = 0.2126R + 0.7152G + 0.0722B`，`(L1+0.05)/(L2+0.05)`）：
    - `#ffffff` vs `#d95030` = **4.09:1**（**低於 AA 4.5:1**，達不到 AAA 7:1）。
    - `#ffffff` vs `#1a1a1a`（現況）= **17.40:1**（現況符合 AA/AAA）。
    - `#ffffff` vs `#2e8b74`（休息綠）= **4.15:1**。
    - `#ffffff` vs 紅色 hover `#e85633`（`#d95030 × brightness(1.07)`）= **3.61:1**。
  - 結論：若採 A2 的 `#d95030`，所有目標按鈕（含 16px bold `.btn-primary`、15px bold `.btn-add`、15px 600 `.mode-switch button`、11px `.play-btn`，皆非 WCAG 定義之「大型文字」）**未達 AA 4.5:1**；hover 狀態更低（3.61:1）。此與需求 §2「維持可讀性」及 §9「文字對比 ≥ 4.5:1」衝突，列為 OQ-1／R-1，需使用者決定（分析不擅自改色值或擴大範圍）。
  - 非文字 UI 邊界（3:1）：`#d95030` 對白卡 `#ffffff` = 4.09:1（≥3:1 通過）；對 `--accent-soft #fdeee9` = 3.62:1（≥3:1 通過）；對頁面底色 `#faf7f4` = 3.83:1。
- NFR-3（版面）：配色變更不得影響版面、響應式斷點（`index.html:330-335`）或造成裁切（`THEME-01`）。
- NFR-4（效能）：僅 CSS 變數值變更，不增加執行期成本、計算或網路請求。
- NFR-5（可維護性）：沿用既有 CSS 自訂屬性慣例（`index.html:8-24`）；不引入新 token、新技術或命名慣例變動（`--btn-accent` 名稱維持，見 OQ-4）。
- NFR-6（無障礙）：保留既有 hover／transition；既有設計未定義自訂 `:focus-visible`／`prefers-color-scheme`／`forced-colors`，本次不新增。色彩提供之意義：模式區分仍由圓環／列底色／checkbox／focus 邊框與文字標籤（「專注中…」／「休息中…」等）承擔，不單靠按鈕顏色。

## 6. Affected Components

| Component | Current behavior | Required change | Evidence |
|---|---|---|---|
| `ui-shell`（主題 token） | `:root` `--btn-accent: #1a1a1a`；`body[data-mode="break"]` 只覆寫 `--accent`／`--accent-soft` | `--btn-accent` 值改為 `#d95030`；不新增 break 覆寫 | `index.html:8-24`；`icm/system-map/COMPONENTS/ui-shell.md:30-53` |
| `.mode-switch button.active` | 兩模式 `#1a1a1a` 底白字 | `#d95030` 底白字；未選中按鈕（透明底、`--muted` 字）不變 | `index.html:88-92`、`78-87`、`356-357`、`605-606` |
| `.btn-primary`（`#toggleBtn`） | 兩模式 `#1a1a1a` 底白字；hover `brightness(1.07)` | `#d95030` 底白字；保留 hover／transition | `index.html:142-153`、`375`、`597-604`、`698` |
| `.btn-add` | 兩模式 `#1a1a1a` 底白字；hover `brightness(1.07)` | `#d95030` 底白字；保留 hover／transition | `index.html:189-199`、`391`、`813-822` |
| `.task.current .play-btn` | 兩模式 `#1a1a1a` 底與邊框、白字 | `#d95030` 底與邊框、白字；非 current `.play-btn` 不變 | `index.html:226-230`、`211-225`、`745`、`752-760` |
| `#toastAction` | `background: var(--accent)`（專注紅／休息綠）、白字；預設隱藏 | **不變**（不在核准 token 範圍）；與休息模式紅色按鈕可能不一致（OQ-2） | `index.html:311-320`、`407`、`562-571`、`675-685` |
| `#ringProgress` 圓環 | `stroke: var(--accent)`（專注 `#d95030`／休息 `#2e8b74`） | 不變 | `index.html:100-105`、`360-364` |
| `#taskInput:focus` | 邊框 `var(--accent)` | 不變 | `index.html:188` |
| `.task.current`（`--accent-soft`） | 專注 `#fdeee9`／休息 `#e9f4f0` 列底色 | 不變 | `index.html:10`、`23`、`210` |
| `.task-main input[type="checkbox"]` | `accent-color: var(--accent)` | 不變 | `index.html:239-245` |
| `.btn-ghost`／`.btn-clear`／`.del-btn`／非 current `.play-btn`／`#toastClose` | 次要按鈕，非 accent 底色 | 不變 | `index.html:154-163`、`211-224`、`259-272`、`280-287`、`321-327`、`374`、`376`、`398` |
| `button:disabled` | `opacity: 0.45` | 不變（範圍內按鈕目前無停用邏輯） | `index.html:34`、`769` |
| `timer-engine`（JS） | 寫入 `body[data-mode]`、更新文字與圓環 | 無行為變更 | `index.html:593-608`、`637-645`、`832` |
| `todo-list`（JS／DOM） | 動態產生 `.task.current .play-btn` 等 | 無結構／行為變更 | `index.html:736-771`、`773-829` |
| `persistence`／`audio-cue`／`toast` | 儲存、音效、Toast 行為 | 無變更 | `index.html:455-473`、`531-559`、`562-586` |
| `icm/system-map` 文件 | `CHANGE-IMPACT.md §6` 要求主題變更後更新卡片與驗證日期 | 與「僅修改 `index.html`」範圍存在張力；見 OQ-6 | `icm/system-map/CHANGE-IMPACT.md:67-75` |

## 7. Data / API / Integration Impact

- 無 API、無後端、無資料庫、無背景工作、無權限系統、無外部整合（`icm/system-map/INTERFACES.md:57-70`）。
- `localStorage` 鍵 `pomodoro-day-YYYY-MM-DD` 與 schema（`tasks[]`、`currentId`、`focusCount`、`tomatoes`）完全不變（`index.html:420-473`、`745-765`、`818`）。
- DOM id／class 契約不變（`index.html:429-450`）；CSS 只改一個變數值，無選擇器或結構變更。
- 外部整合僅瀏覽器本身（`localStorage`、WebAudio、`document.title`、DOM 事件），皆不受影響。
- 若 OQ-6 決定更新系統地圖文件，需重新驗證引用、更新日期／提交並重建索引／連結；否則維持文件現況並於結案證據揭露。

## 8. Edge Cases and Failure Scenarios

- **hover 對比度下降**：`.btn-primary:hover`／`.btn-add:hover` 使用 `filter: brightness(1.07)`（`index.html:153、199`）。`#d95030` 套用後約為 `#e85633`，白字對比降至 **3.61:1**（低於 AA 4.5:1，也低於基準 `#d95030` 的 4.09:1）。hover 時短暫出現可讀性下降；依 BR-9 規則保留，接受與否見 OQ-1／OQ-5。
- **`:disabled` 合成對比**：`button:disabled { opacity: 0.45 }`（`index.html:34`）會將按鈕整體（含白字）以 45% 疊在白卡 `#ffffff` 上：紅底白字合成後對比約 **1.85:1**（近黑底白字約 2.88:1）。目前四類目標按鈕**無停用邏輯**，屬未來風險（R-5），非現況回歸。
- **`#toastAction` 與休息模式不一致**：`#toastAction` 仍用 `var(--accent)`（`index.html:312`）。專注模式下與按鈕同為 `#d95030`；休息模式下 Toast 動作按鈕為綠色 `#2e8b74`，而頁面其他按鈕為紅色。此為 TASK-0001 保留基線（OQ-1 不改）之延續，列 OQ-2，不擅自變更。
- **專注模式紅色元素聚集**：變更後專注模式的按鈕、圓環、checkbox、輸入框 focus 邊框、列底色皆為紅色系（`#d95030`／`#fdeee9`），按鈕與圓環同色；屬 A1／A2 的視覺結果，非缺陷（觀察）。
- **休息模式雙色調**：休息模式按鈕紅、圓環／列底色／checkbox／focus 邊框綠（A3／A4）。屬核准的取捨；須驗證者確認無誤以為主題未切換。
- **色覺辨識（既有）**：`#d95030` 相對亮度 L=0.2070、`#2e8b74` L=0.2031，兩者對比僅 **1.02:1**（幾乎等亮度，僅色相不同）。模式切換的 accent 訊號對紅綠色覺障礙者原本就弱（改動前即如此）；文字標籤（「專注中…」／「休息中…」、「專注」／「休息」按鈕）仍提供非色彩線索。本次變更不惡化亦不改善，記錄為觀察。
- **`.play-btn` hover 優先序**：`.task.current .play-btn` 特異性 (0,3,0)（`index.html:226-230`）高於 `.play-btn:hover` (0,2,0)（`index.html:225`），目前任務按鈕 hover 時不被 accent 覆蓋；改紅後行為不變。非 current `.play-btn:hover` 維持模式 accent（FR-4）。
- **模式切換過渡**：`.mode-switch button` 有 `transition: all 0.2s`（`index.html:86`），`.btn-primary`／`.btn-add` 有 `background 0.3s`（`index.html:151、197`）。`--btn-accent` 固定為紅使按鈕背景不再隨模式改變，但宣告保留；圓環 `stroke 0.3s`（`index.html:102`）與列底色 `background 0.15s`（`index.html:207`）仍正常過渡。無殘留紅綠切換風險（因按鈕不受模式影響）。
- **CSS 變數解析**：`--btn-accent` 僅於 `:root` 宣告 1 次（`index.html:11`）；`body[data-mode="break"]`（`index.html:21-24`）未宣告同名變數，無層疊覆寫衝突。若實作誤於 break 區塊加入同名覆寫，會使休息模式按鈕變綠，違反 A3（驗證需檢查）。
- **瀏覽器專注外框**：四類按鈕無自訂 `:focus-visible`，依賴 UA 預設外框；改底為紅不應移除外框（既有行為保留，不新增樣式）。
- **強制色彩／深色模式**：無 `prefers-color-scheme`／`forced-colors` 規則（既有）；高對比模式由 UA 覆寫，不在本次範圍。
- **`#toastAction` 顯示條件**：預設 `display:none`（`index.html:407`），僅專注完成且存在未完成目前任務時出現（`index.html:675-685`）；未納入範圍故不新增測試要求，但若後續 OQ-2 選納入，需觸發該狀態驗證。
- **差值風險**：實作僅需改動 `index.html:11` 一行的值；若誤改選擇器、刪除 `--accent` 宣告或更動 HTML／JS，將破壞非按鈕 accent、模式切換或功能。應以 `git diff -- index.html` 確認單行變更（`--btn-accent: #1a1a1a;` → `#d95030;`）。
- **需求文件內部不一致**：需求 §9 AC 要求「文字對比 ≥ 4.5:1」，但 A2 指定 `#d95030` 實算 4.09:1，兩者無法同時滿足。屬需求層級衝突，非實作可解，必須於 OQ-1 由使用者決定（R-1）。

## 9. Security / Permission Impact

- 無安全或權限影響：無輸入處理、無網路、無伺服器、無憑證／個資流程。
- 不新增外部資源、inline script 或第三方樣式；既有以 `textContent` 寫入任務文字之防注入機制維持不變（`index.html:761-762`）。
- 無部署或生產環境操作；無破壞性指令需求。

## 10. Compatibility and Migration Impact

- 無資料遷移；`localStorage` 舊資料（含缺少 `tomatoes` 欄位）行為不變（`index.html:455-473`、`749-751`）。
- 無 HTML／JS／DOM 契約變更；瀏覽器相容性與現況相同（CSS 自訂屬性已是既有需求）。
- 視覺相容性：使用者會看到兩模式按鈕由近黑改為磚紅；休息模式呈現紅按鈕＋綠 accent 的雙色調設計（A3／A4 已核准）。
- 對比度相容性：TASK-0001 將按鈕改黑後白字對比 17.40:1（AA/AAA）；本次改紅降至 4.09:1，屬**可讀性退化**（hover 3.61:1），由 NFR-2／OQ-1 處理。註：`#toastAction` 在專注模式下白字對 `#d95030` 早已是 4.09:1（既有狀態，非本次新增），本次等同把該既有對比水準延伸至主要按鈕。
- 既有手動檢查 `THEME-01`（版面）不檢查色彩；`SMOKE-03` 檢查「強調色／主題透過 `body[data-mode]` 變更」，因非按鈕 accent 仍由 `body[data-mode]` 驅動，契約成立。
- 文件相容性：若更新 `icm/system-map`（OQ-6），需同步更新驗證日期與提交並重跑 `node _tools/index.mjs system-map/COMPONENTS system-map/processes` 與 `node _tools/links.mjs`（`icm/system-map/CHANGE-IMPACT.md:9-13、67-75`）。

## 11. Acceptance Criteria

> 對比度相關 AC 之判定取決於 OQ-1（色值是否維持 `#d95030` 或改為達 AA 之較深紅）；下列 AC-7 以實測數值為準，不以「通過 AA」為前提。

- AC-1：Given 開啟 `index.html` 於專注模式，When 檢視 `.btn-primary`（`#toggleBtn`）、`.btn-add`、`.mode-switch button.active`、`.task.current .play-btn`（需先新增一項任務並點其 `.play-btn` 設為目前任務），Then 四者 computed `background-color` 為核准紅色（若維持 A2 即 `rgb(217, 80, 48)`／`#d95030`）、`color` 為 `rgb(255, 255, 255)`，且 `.task.current .play-btn` 的 `border-color` 為 `rgb(217, 80, 48)`。
- AC-2：Given 切換至休息模式（點「休息」或「跳過」，`index.html:702`、`655-657`），When 檢視 AC-1 的四類按鈕，Then 其背景／邊框／文字仍為核准紅色／同色／`#ffffff`，不呈現 `#2e8b74` 綠色。
- AC-3：Given 分別處於專注與休息模式，When 檢視非按鈕 accent 元素，Then `#ringProgress` stroke 分別為 `#d95030`／`#2e8b74`；checkbox `accent-color` 為 `#d95030`／`#2e8b74`；`.task.current` 底色為 `#fdeee9`／`#e9f4f0`；`#taskInput:focus` 邊框為 `#d95030`／`#2e8b74`；非 current `.play-btn:hover` 邊框與文字為模式 accent（皆與修改前一致）。
- AC-4：Given 檢視次要按鈕 `.btn-ghost`（重置／跳過）、`.btn-clear`（清除已完成）、`.del-btn`、非 current `.play-btn`、`#toastClose`，When 與修改前樣式比較，Then 無變更。
- AC-5：Given 操作 `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`（開始／暫停／繼續／重置、模式切換／跳過、新增／勾選／刪除／清除已完成／設定與取消目前任務），When 操作按鈕，Then 文字、狀態更新與功能行為與修改前一致，console 無錯誤。
- AC-6：Given 桌面寬度 >820px 與窄幅 ≤820px，When 執行 `THEME-01`，Then 版面（雙欄／單欄）不變且控制項未被裁切；執行 `REG-01`，Then Network 零外部請求、console 無錯誤。
- AC-7：Given 目標按鈕為核准紅底白字，When 以 WCAG 2.x 相對亮度公式計算對比度，Then 記錄實際值：若 A2 維持 `#d95030` 則為 **4.09:1**（未達 AA 4.5:1）、hover 約 **3.61:1**；若 OQ-1 改採達 AA 之紅色（例如 `#c2402a` 5.17:1、`#c0392b` 5.44:1、`#b83a22` 5.73:1，hover 分別約 4.62／4.88／5.14:1），Then 須 ≥ 4.5:1 且於驗收證據列式。**在 OQ-1 未決前，此 AC 不得宣稱通過需求 §9 之 4.5:1 要求。**
- AC-8：Given `git diff -- index.html`，When 審查變更，Then 僅 `<style>` 內一行（`--btn-accent` 值，`index.html:11`）變更，或（若 OQ-1 核准改色）同一行改為核准色值；HTML、DOM id／class、`<script>`、其他檔案均無變更。
- AC-9：Given 檢視 hover／transition／`:disabled` 規則，When 滑過或操作目標按鈕，Then 既有規則仍在（`button:disabled` `index.html:34`、`.btn-primary` transition／hover `index.html:151、153`、`.btn-add` `index.html:197、199`、`.mode-switch button` `index.html:86`、`.play-btn:hover` `index.html:225`），且 `.task.current .play-btn` 仍優先於 `.play-btn:hover`。
- AC-10：Given 檢視 `#toastAction`，When 觸發 Toast 動作（專注完成且目前任務未完成）或檢視 CSS，Then 其 `background` 仍為 `var(--accent)`（`index.html:312`），未因本任務改為 `--btn-accent`（除非 OQ-2 另有核准）。

## 12. Assumptions and Open Questions

### 已核准之需求與假設（需求 v1，entry 002）
- A1：範圍為目前「按鈕主題」token `--btn-accent` 改為紅色系，非按鈕 accent 元素維持不變。
- A2：紅色沿用既有專注模式 accent `#d95030`（若需其他色值須使用者另行提供）。
- A3：專注與休息模式的按鈕主題皆改為紅色系。
- A4：休息模式綠色 accent `#2e8b74` 與非按鈕 accent 元素維持不變；次要按鈕樣式不變。
- Q1–Q4 未另附答案，依核准內容以 A1–A4 為範圍（`approval-log.md` entry 002）。

### 分析確認之事實
- F-1：`--btn-accent` 僅於 `:root` 定義一次（`index.html:11`），引用 5 處皆為按鈕（`index.html:89、143、190、227、228`）；`body[data-mode="break"]` 未覆寫（`index.html:21-24`）。
- F-2：現況四類按鈕在兩模式皆為 `#1a1a1a` 白字（TASK-0001 結果已提交於 `HEAD`，`git show HEAD:index.html` 相符；基線 `git diff -- index.html` 為空）。
- F-3：僅改 `index.html:11` 的 token 值即完成需求範圍內全部按鈕改色，無需修改任何選擇器。
- F-4：`#toastAction` 使用 `--accent` 而非 `--btn-accent`（`index.html:312`），且 TASK-0001 已決定維持基線不改。
- F-5：對比度實算：`#ffffff` vs `#d95030` = 4.09:1；vs `#1a1a1a` = 17.40:1；vs `#2e8b74` = 4.15:1；`#d95030` hover `#e85633` = 3.61:1；`#d95030` vs `#fdeee9` = 3.62:1；`#d95030` vs `#ffffff` = 4.09:1。
- F-6：倉庫無自動化測試框架；驗證依 `icm/pipeline/04_validation/references/manual-test-checklist.md`（`icm/knowledge/testing-standards.md:1-4`）。

### 未決問題（需使用者決定，分析階段不代決）
- **OQ-1（高，阻礙／需先決）**：對比度矛盾。需求 §2 要求維持可讀性、§9 AC 要求文字對比 ≥ 4.5:1，但 A2 的 `#d95030` 白字僅 **4.09:1**（未達 WCAG AA 4.5:1），hover 更降至 3.61:1。選項：
  - (a) 維持 `#d95030`，明示接受 AA 未達標（與現況 `#1a1a1a` 17.40:1 相比為可讀性退化），並修改需求 AC 之措辭；
  - (b) 改採同為紅色系但達 AA 的較深紅（需使用者核准色值，屬 A2 變更）：候選 `#c2402a`（白字 5.17:1、hover 4.62:1）、`#c0392b`（5.44:1、hover 4.88:1，程式碼既有 `.del-btn:hover` 色 `index.html:272`）、`#b83a22`（5.73:1、hover 5.14:1）、`#a8321f`（6.69:1、hover 6.02:1）。
  - 分析不代為選色；建議先決此項再進入設計。
- **OQ-2**：`#toastAction`（`index.html:311-320`）在休息模式仍為綠色 `#2e8b74` 白字，與其他紅色按鈕不一致。選項：(a) 維持基線不改（符合現行核准範圍，推薦最小變更，並記錄不一致）；(b) 改為 `var(--btn-accent)`（擴大範圍，且需重驗其餘語意）。
- **OQ-3**：休息模式「紅色按鈕＋綠色 accent（圓環／列底色／checkbox／focus 邊框）」雙色調為 A3／A4 的直接結果；請確認接受此視覺混合，或另提範圍變更（不在本次分析擅自處理）。
- **OQ-4**：`--btn-accent` 現與專注模式 `--accent` 同值，名稱語意略嫌重複；建議維持名稱以最小 diff（基線），是否重命名為純命名議題，不影響行為。
- **OQ-5**：若 OQ-1 維持 `#d95030`，hover `brightness(1.07)` 使對比降至 3.61:1；是否維持既有 hover 規則（基線），或另議 hover 樣式（需範圍核准）。
- **OQ-6**：`icm/system-map/CHANGE-IMPACT.md §6` 要求主題變更後更新系統地圖文件；但需求 §5 限「僅修改 `index.html` 的樣式」（需求 §5 允許範圍外之例外需核准）。要否授權更新 `icm/system-map` 文件？若否，於結案證據揭露文件未同步（建議維持不更新文件以符合範圍）。
- **OQ-7（觀察）**：範圍內按鈕目前無停用邏輯；若未來加入，`opacity: 0.45` 在紅底上合成對比約 1.85:1，屆時需重新評估（非本次範圍）。

## 13. Risks and Recommendations

| ID | 風險／觀察 | 可能性／影響 | 證據 | 建議 |
|---|---|---|---|---|
| R-1 | **WCAG AA 對比未達標**：白字對 `#d95030` 4.09:1（<4.5:1），hover 3.61:1；與需求 §2／§9（≥4.5:1）矛盾 | 高／高（可讀性與合規） | 實算 §5 NFR-2；`index.html:9、143、144` | 於 OQ-1 明確決定：接受偏離並修正需求 AC 措辭，或改採達 AA 之較深紅（`#c2402a` 5.17／`#c0392b` 5.44／`#b83a22` 5.73）。未決前不建議進入實作；不代為改色 |
| R-2 | 休息模式 `#toastAction` 綠色與紅色按鈕不一致 | 中／低（視覺一致性） | `index.html:312、407、675-685`；F-4 | 依 OQ-2 決定；基線為不改並於文件揭露 |
| R-3 | 休息模式雙色調（紅按鈕＋綠 accent）與專注模式紅色元素聚集 | 中／低（使用者認知） | `index.html:21-24`、A3／A4 | 依 OQ-3 確認接受；驗證時於兩模式皆目視確認 |
| R-4 | 紅／綠 accent 幾乎等亮度（1.02:1），色覺辨識僅靠色相 | 既有／低 | 實算 L：`#d95030` 0.2070、`#2e8b74` 0.2031 | 非本次變更；不納入範圍，僅記錄；模式有文字標籤輔助 |
| R-5 | 範圍內按鈕未來停用時 45% opacity 合成對比約 1.85:1 | 低／低（目前無停用） | `index.html:34`、`769` | 未來新增停用邏輯時重評；本次不變更 |
| R-6 | 誤改 `--accent` 或 break 覆寫導致非按鈕 accent 或休息模式按鈕偏差 | 低／高 | `index.html:9-10、21-24` | 實作僅改 `index.html:11` 一行；驗證比對 `git diff -- index.html` 與 AC-1～AC-3 |
| R-7 | `icm/system-map` 文件未同步（與 `CHANGE-IMPACT §6`） | 低／低 | `icm/system-map/CHANGE-IMPACT.md:67-75` | 依 OQ-6 決定；維持範圍則揭露 |
| R-8 | hover 視覺回饋可接受度（`brightness(1.07)` 對紅底變化可見，但對比下降） | 低／低 | `index.html:153、199` | 維持基線；QA 於瀏覽器目視確認 |
| R-9 | 需求本身 AC（≥4.5:1）與 A2 不相容，可能造成驗收無法通過 | 高／高（流程） | `01-requirement.md:2、63` vs A2；§5 實算 | 於核准分析前或同時解決 OQ-1；必要時由需求接收建立新版本需求（不得覆寫已核准文件） |

**建議測試集合**（依 `icm/system-map/CHANGE-IMPACT.md §6` 與 `manual-test-checklist.md`）：`THEME-01`、`SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`REG-01`；加上 AC-1～AC-10 之 computed style／目視檢查與對比計算證據。若 OQ-2 選 (b)，加做 `FINISH-01`。

**進入下一階段建議**：分析上可辨識為**單行 token 值變更**，但 **OQ-1（對比／色值）與 R-1／R-9 具阻礙性**：在 OQ-1 未決前，需求 §9 的 ≥4.5:1 驗收條件無法在採 `#d95030` 下成立。建議先取得使用者對 OQ-1 的明確決定（維持 `#d95030` 並接受偏離，或核准較深紅色值），再進入設計階段；其餘 OQ-2～OQ-7 可依基線帶入設計但不應預設改變。

## 14. Approval
- Version: v1
- Decision: Pending
- User approval reference / exact wording:
