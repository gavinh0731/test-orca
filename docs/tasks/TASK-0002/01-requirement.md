# Requirement Brief

- Task ID: TASK-0002
- Title: 主題改為紅色
- Requester: 使用者
- Date: 2026-12-19
- Priority: Normal (待確認)
- State: PENDING_REQUIREMENT_APPROVAL

## 1. Problem / Background

`index.html` 目前按鈕主題色由 `:root` 的 `--btn-accent: #1a1a1a`（TASK-0001 改為黑色）控制；
頁面其他強調色（accent）仍為專注模式磚紅 `#d95030`、休息模式綠 `#2e8b74`。
使用者本次請求為「主題改為 紅色」，範圍與紅色色值未指明，需在需求階段釐清。

## 2. Objective

依使用者核准的範圍，將 `index.html` 的主題色調整為紅色系，同時維持既有版面、互動與無障礙可讀性。

## 3. Expected Behavior

- 受影響的主題元素（範圍待 Q1 確認）呈現核准的紅色系。
- 文字與背景對比仍符合可讀性（例如白字對紅底達 WCAG AA 4.5:1）。
- 非主題元素與既有功能行為維持不變。

## 4. In Scope

- 待確認：`index.html` 的主題色（見釐清問題 Q1–Q4 與假設 A1–A4）。

## 5. Out of Scope

- 未經核准的版面、功能與 JavaScript 行為變更。
- 任何非 `index.html` 的檔案（除非核准範圍擴及）。

## 6. Constraints
- Technical: 單一靜態 HTML 檔，樣式內嵌於 `<style>`，以 CSS 變數（`--btn-accent`、`--accent`、`--accent-soft`）控制主題。
- Compatibility: 保留既有 HTML 結構與 class 名稱。
- Security: 無。
- Operational: 無。
- Deadline: 無。

## 7. Clarifying Questions

- Q1：範圍為何？
  - (a) 僅按鈕主題色：將 `--btn-accent`（現為黑 `#1a1a1a`）改為紅色系（沿用 TASK-0001 定義的「按鈕主題」範圍）。
  - (b) 整體頁面主題改為紅色系：包含背景（`--bg`）、卡片、邊框等一併調整為紅色調（影響較大，需另行設計）。
  - (c) 按鈕＋非按鈕 accent 全部改為紅色系（即 `--btn-accent`、`--accent`、`--accent-soft`）。
- Q2：紅色色值偏好？
  - (a) 沿用專注模式既有磚紅 `#d95030`（搭配 `--accent-soft: #fdeee9`）。
  - (b) 其他色值（例如 `#c62828`、`#d32f2f`），請指定。
- Q3：「休息」模式目前的綠色 accent（`#2e8b74`）是否維持，或也改為紅色？
- Q4：是否需維持與 TASK-0001 相同的可見性／對比要求（白字對主題底 ≥ 4.5:1，hover／:disabled 規則保留）？

## 8. Assumptions (not approved decisions)

- A1：假設範圍為目前「按鈕主題」token `--btn-accent` 改為紅色系（與 TASK-0001 定義的按鈕主題一致），非按鈕 accent 元素維持不變。
- A2：假設紅色沿用既有專注模式 accent `#d95030`；若選其他色值需使用者提供。
- A3：假設專注與休息模式的按鈕主題皆改為紅色系（休息模式目前按鈕已是 `--btn-accent`，非綠色）。
- A4：休息模式綠色 accent（`#2e8b74`）與非按鈕 accent 元素維持不變；次要按鈕樣式不變。

## 9. Acceptance Criteria

- Given 開啟 `index.html`，When 檢視受影響按鈕，Then 其主題色為核准的紅色色值，文字對比 ≥ 4.5:1。
- Given 操作開始／暫停、新增任務、切換模式、設定目前任務，When 操作按鈕，Then 功能行為與修改前一致。
- Given 休息模式，When 檢視按鈕，Then 依核准的 Q3 決定呈現紅色系（或維持既有設計）。
- Given 未在核准範圍內的元素（非按鈕 accent、次要按鈕等），When 檢視，Then 樣式維持不變。
- Given `git diff -- index.html`，When 審查，Then 變更僅限於 `<style>` 內核准範圍，HTML 與 `<script>` 未變。

## 10. Intake Recommendation

建議先回答 Q1–Q4 以確定範圍與色值；若同意假設 A1–A4（按鈕主題改為 `#d95030`），可直接核准需求 v1，我將據以進入系統分析階段。

## 11. Approval
- Document version: v1
- Decision: Pending
- User approval reference / exact wording:
- Notes: 等待使用者回覆釐清問題或核准需求 v1。
