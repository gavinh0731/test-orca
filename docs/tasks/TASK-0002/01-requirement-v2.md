# Requirement Brief

- Task ID: TASK-0002
- Requirement version: v2（變更自 v1，不覆寫 `01-requirement.md` v1）
- Title: 主題改為紅色
- Requester: 使用者
- Date: 2026-12-19
- Priority: Normal
- State: PENDING_DESIGN_APPROVAL
- Basis: CR-001（`approval-log.md`）；使用者原文「批准 TASK-0002 的分析 v1；OQ-1 維持 #d95030（接受 AA 未達標），其餘 OQ 保留基線」（entry 003）

## 1. Problem / Background

`index.html` 目前按鈕主題色由 `:root` 的 `--btn-accent: #1a1a1a`（TASK-0001 改為黑色）控制；
頁面其他強調色（accent）仍為專注模式磚紅 `#d95030`、休息模式綠 `#2e8b74`。
使用者請求「主題改為 紅色」，已於需求 v1 定義範圍（A1–A4）並獲核准。

## 2. Objective

依已核准範圍，將 `index.html` 的按鈕主題色由近黑改為紅色 `#d95030`，同時維持既有版面、互動；
文字對比以「實測並揭露」處理（見 §6、§9；使用者已明示接受 AA 未達標）。

## 3. Expected Behavior

- 四類按鈕（`.mode-switch button.active`、`.btn-primary`、`.btn-add`、`.task.current .play-btn`）
  在專注與休息兩模式皆為紅底 `#d95030`、白字 `#ffffff`；`.task.current .play-btn` 邊框同色。
- 按鈕文字對比實測約 4.09:1（hover 約 3.61:1），**已知未達 WCAG AA 4.5:1，經使用者明示接受**。
- 非按鈕 accent 元素、休息模式綠色 accent `#2e8b74`、次要按鈕、`#toastAction`、HTML 與 JavaScript 行為維持不變。

## 4. In Scope

- 僅 `index.html` `<style>` 中按鈕主題 token `--btn-accent` 的值（依分析：`index.html:11`）。

## 5. Out of Scope

- `--accent`、`--accent-soft`、`body[data-mode="break"]` 覆寫、非按鈕 accent 元素。
- 次要按鈕、`#toastAction`（依 OQ-2 基線不改）。
- 版面、功能、JavaScript、`localStorage` 與任何其他檔案；`icm/system-map` 文件不更新（OQ-6）。

## 6. Constraints
- Technical: 單一靜態 HTML 檔，樣式內嵌於 `<style>`，僅改 CSS 變數值。
- Compatibility: 保留既有 HTML 結構、class 名稱與模式驅動的 accent 行為。
- Security: 無。
- Operational: 無。
- Deadline: 無。
- Accessibility：沿用既有 hover／transition／`:disabled` 規則；白字對 `#d95030` 對比 4.09:1 未達 AA 4.5:1，為已核准之可讀性退化（OQ-1(a)）。

## 7. Clarifying Questions（已由核准決定）

- Q1 範圍：以 A1（僅按鈕主題 token `--btn-accent`）為準。
- Q2 色值：以 A2 `#d95030` 為準（OQ-1 裁決維持）。
- Q3 休息模式：以 A3／A4 為準（按鈕紅色；綠色 accent 維持）。
- Q4 對比：原「≥4.5:1」要求已由 OQ-1(a) 變更為「實測並揭露、接受未達 AA」。

## 8. Assumptions (已核准範圍)

- A1：範圍為按鈕主題 token `--btn-accent` 改為紅色系；非按鈕 accent 元素維持不變。
- A2：紅色為 `#d95030`（專注模式既有 accent）。
- A3：專注與休息兩模式按鈕主題皆為紅色系。
- A4：休息模式綠色 accent `#2e8b74`、非按鈕 accent 元素與次要按鈕樣式不變。
- 其餘基線（OQ-2～OQ-7）：`#toastAction` 不改、接受休息模式雙色調、`--btn-accent` 名稱維持、既有 hover 規則維持、`icm/system-map` 文件不更新並於結案揭露。

## 9. Acceptance Criteria

- AC-1：Given 開啟 `index.html` 於任一模式，When 檢視四類按鈕，Then 其主題色為 `#d95030`、文字 `#ffffff`，`.task.current .play-btn` 邊框同色（詳細見分析 v1 §11）。
- AC-2：Given 操作開始／暫停、新增任務、切換模式、設定目前任務，When 操作按鈕，Then 功能行為與修改前一致。
- AC-3：Given 非按鈕 accent 元素（圓環、checkbox、目前任務列底色、focus 邊框、非 current `.play-btn:hover`）、次要按鈕與 `#toastAction`，When 檢視，Then 樣式維持不變。
- AC-4（修訂自 v1 AC-7，依 OQ-1(a)）：Given 核准紅色 `#d95030` 搭配白字，When 以 WCAG 2.x 相對亮度公式實算，Then **記錄實際對比值（約 4.09:1；hover 約 3.61:1）並明確揭露未達 AA 4.5:1**；此未達標為使用者已核准接受之項目，不視為驗收失敗。
- AC-5：Given `git diff -- index.html`，When 審查，Then 變更僅限 `<style>` 內核准範圍（預期為 `--btn-accent` 值單行），HTML 與 `<script>` 未變，其他檔案未改。
- AC-6：Given 操作既有功能，When 執行 `SMOKE-01`～`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`，Then 功能／版面／無外部請求與 console 零錯誤與修改前一致。

## 10. Intake Recommendation

需求 v2 僅反映 OQ-1(a) 的對比措辭變更與其餘 OQ 基線確認，範圍與 v1 相同。已具備進入設計階段之條件。

## 11. Approval
- Document version: v2
- Decision: 依 `approval-log.md` entry 003 及 CR-001 核准（原文：「批准 TASK-0002 的分析 v1；OQ-1 維持 #d95030（接受 AA 未達標），其餘 OQ 保留基線」）
- User approval reference / exact wording: 同上
- Notes: v2 為 CR-001 之文件版本；不覆寫 v1。
