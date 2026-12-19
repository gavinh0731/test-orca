# Requirement Brief

- Task ID: TASK-0001
- Title: 將按鈕主題改為黑色
- Requester: 使用者
- Date: 2026-12-19
- Priority: Normal (待確認)
- State: PENDING_REQUIREMENT_APPROVAL

## 1. Problem / Background

目前的番茄鐘／待辦網頁（`index.html`）按鈕主題色使用 `--accent`：
專注模式為磚紅色（`#d95030`），休息模式為綠色（`#2e8b74`）。
使用者希望將「按鈕主題」改為黑色。此請求範圍未指明，需在需求階段釐清。

## 2. Objective

將 `index.html` 中按鈕的主題色改為黑色，同時維持既有版面、互動與無障礙可讀性。

## 3. Expected Behavior

- 受影響按鈕的主要視覺色（背景或強調色）改為黑色系。
- 文字與背景對比仍符合可讀性（白字對黑底）。
- 非按鈕的 accent 用途（進度圓環、checkbox、目前任務列底色、文字強調等）是否一併變更，待確認。

## 4. In Scope

- 待確認：`index.html` 中的按鈕樣式（見假設 A1、釐清問題 Q1）。

## 5. Out of Scope

- 非經核准範圍的版面、功能、JavaScript 行為變更。
- 任何非 `index.html` 的檔案（除非核准範圍擴及）。

## 6. Constraints
- Technical: 單一靜態 HTML 檔，樣式內嵌於 `<style>`。
- Compatibility: 保留既有 HTML 結構與 class 名稱。
- Security: 無。
- Operational: 無。
- Deadline: 無。

## 7. Clarifying Questions

- Q1：哪些按鈕要改成黑色？
  - (a) 所有帶主題色的按鈕：`▶ 開始/暫停`（`.btn-primary`）、`新增`（`.btn-add`）、模式切換選中項（`.mode-switch button.active`）、目前任務的播放按鈕（`.task.current .play-btn`）。
  - (b) 僅主要行動按鈕：`.btn-primary` 與 `.btn-add`。
  - (c) 全部按鈕（含 ghost/clear/delete 等次要按鈕）都改為黑色樣式。
- Q2：「休息」模式目前使用綠色 accent；改為黑色後，兩個模式（專注／休息）的按鈕是否都要是黑色，或僅專注模式？
- Q3：非按鈕的 accent 元素（進度圓環、checkbox、目前任務列底色、文字／邊框 hover 色）是否維持原色，或一併改為黑色系？
- Q4：黑色的具體色值偏好：純黑 `#000000`、近黑 `#1a1a1a`，或沿用既有文字色 `#26221f`？

## 8. Assumptions (not approved decisions)

- A1：除非另行指示，假設範圍為「所有帶主題色的按鈕」改為黑色，非按鈕 accent 元素維持不變。
- A2：假設專注與休息模式的按鈕主題都改為黑色。
- A3：假設使用近黑 `#1a1a1a`（hover 提亮或降低亮度）以維持一致視覺；實際色值待確認。
- A4：既有次要按鈕（`.btn-ghost`、`.btn-clear`、`.del-btn`、`.play-btn` 非 current 狀態）樣式不變。

## 9. Acceptance Criteria

- Given 開啟 `index.html`，When 檢視上述按鈕，Then 其主題色為核准的黑色色值，白字對比清晰。
- Given 暫停/開始、新增任務、切換模式、設定目前任務，When 操作按鈕，Then 功能行為與修改前一致。
- Given 休息模式，When 檢視按鈕，Then 依核准的 Q2 決定呈現黑色（或維持原設計）。
- Given 次要按鈕，When 檢視，Then 依核准範圍維持既有樣式。

## 10. Intake Recommendation

建議先回答 Q1–Q4 以確定範圍；若同意假設 A1–A4，可直接核准需求 v1，我將據以進入系統分析階段。

## 11. Approval
- Document version: v1
- Decision: Pending
- User approval reference / exact wording:
- Notes: 等待使用者回覆釐清問題或核准需求 v1。
