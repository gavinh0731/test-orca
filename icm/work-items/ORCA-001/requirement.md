# 需求 - ORCA-001

- 工作項目：ORCA-001
- 類型：IMPROVEMENT
- 請求者：使用者
- 日期：2026-12-19
- 來源／參考：本紀錄為回溯收錄，改寫自 TASK-0002 的已核准需求（原 `docs/tasks/TASK-0002/01-requirement.md` v1、`01-requirement-v2.md` v2、`approval-log.md`；該目錄已依使用者指示於 2026-12-19 刪除，原文可於 git 提交 `4f428f7` 查閱）。內容與已核准範圍一致，未新增需求。

## 問題／背景

`index.html` 目前按鈕主題色由 `:root` 的 `--btn-accent: #1a1a1a`（TASK-0001 改為近黑）控制；頁面其他強調色（accent）為專注模式磚紅 `#d95030` 與休息模式綠色 `#2e8b74`。使用者請求「主題改為 紅色」，範圍與色值已於 TASK-0002 需求與分析階段核准。

## 預期行為

- 四類按鈕（`.mode-switch button.active`、`.btn-primary`、`.btn-add`、`.task.current .play-btn`）在專注與休息兩模式皆為核准的紅色 `#d95030` 底、白色 `#ffffff` 文字；`.task.current .play-btn` 的邊框同為 `#d95030`。
- 按鈕文字對比實算約 4.09:1（hover 約 3.61:1），已知未達 WCAG AA 4.5:1，**經使用者明示接受**（OQ-1(a)、TASK-0002 approval-log entry 003）。
- 非按鈕 accent 元素（`#ringProgress` stroke、`#taskInput:focus` 邊框、`.task.current` 底色、checkbox `accent-color`、非 current `.play-btn:hover`）、休息模式綠色 accent `#2e8b74`、次要按鈕、`#toastAction`、HTML 與 JavaScript 行為維持不變。

## 範圍

### 範圍內

- 僅 `index.html` `<style>` 中 `:root` 的按鈕主題 token `--btn-accent` 值變更（`index.html:11`）。

### 範圍外

- `--accent`、`--accent-soft`、`body[data-mode="break"]` 覆寫與其他 CSS 宣告／選擇器。
- 非按鈕 accent 元素、休息模式綠色 accent、次要按鈕、`#toastAction`（OQ-2 基線不改）。
- 版面、HTML 結構、DOM id／class、`<script>` 行為、`localStorage` schema 與鍵。
- 任何其他檔案；`icm/system-map` 文件不更新（OQ-6 基線，結案揭露）。

## 限制

- 技術：單一靜態 HTML 檔（`index.html`），樣式內嵌於 `<style>`，無建置流程；僅改 CSS 變數值。
- 相容性：保留既有 HTML 結構、class 名稱與模式驅動的 accent 行為。
- 安全性：無安全或權限影響；不新增外部資源或網路請求。
- 營運：無部署；無資料遷移。
- 無障礙：沿用既有 hover／transition／`:disabled` 規則；白字對 `#d95030` 對比 4.09:1 未達 WCAG AA 4.5:1，為已核准接受之可讀性退化。

## Acceptance Criteria

- [ ] **AC-1** 給定開啟 `index.html` 於專注模式，當檢視 `.btn-primary`（`#toggleBtn`）、`.btn-add`、`.mode-switch button.active`、`.task.current .play-btn`（先新增任務並設為目前任務），則其 computed 背景色為 `rgb(217, 80, 48)`（`#d95030`）、文字色為 `rgb(255, 255, 255)`，且 `.task.current .play-btn` 邊框為 `rgb(217, 80, 48)`。
- [ ] **AC-2** 給定切換至休息模式，當檢視上述四類按鈕，則其背景／邊框／文字仍為 `#d95030`／同色／`#ffffff`，不呈現 `#2e8b74`，且操作按鈕之功能行為與修改前一致。
- [ ] **AC-3** 給定分別處於專注與休息模式，當檢視非按鈕 accent 元素（`#ringProgress` stroke、checkbox `accent-color`、`.task.current` 底色、`#taskInput:focus` 邊框、非 current `.play-btn:hover`）、次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、非 current `.play-btn`、`#toastClose`）與 `#toastAction`，則樣式維持不變（`#toastAction` 仍為 `var(--accent)`）。
- [ ] **AC-4** 給定核准紅色 `#d95030` 搭配白字，當以 WCAG 2.x 相對亮度公式實算，則記錄實際對比（約 4.09:1，hover 約 3.61:1）並明確揭露未達 AA 4.5:1；此為使用者已核准接受項目，不視為驗收失敗，亦不得宣稱通過 AA。
- [ ] **AC-5** 給定 `git diff -- index.html`，當審查變更，則僅 `<style>` 內核准範圍一行（`index.html:11` `--btn-accent` 值）變更，HTML、DOM id／class、`<script>` 與其他檔案均無變更。
- [ ] **AC-6** 給定操作既有功能，當執行 `SMOKE-01`～`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`（依 `icm/pipeline/04_validation/references/manual-test-checklist.md`），則功能／版面／無外部請求與 console 零錯誤與修改前一致；無法於本環境執行之項目須標記 `BLOCKED`／`NOT TESTED` 並註明原因。

## 請求者的待解問題

- 無。原 OQ-1～OQ-7 已於 TASK-0002 approval-log entry 003 裁決：OQ-1(a) 維持 `#d95030` 並接受 AA 未達標；OQ-2～OQ-7 保留基線。
