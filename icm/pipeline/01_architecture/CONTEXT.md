# 01_architecture - 理解影響並設計

一項職責：將已路由的需求轉化為經核准的技術理解——現有 Orca 系統今日的行為、此變更觸及什麼，以及能滿足需求的最小設計。本階段絕不編輯產品程式碼。

## 輸入

- 工作中（本次執行）：`../../work-items/{ORCA-ID}/CONTEXT.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/requirement.md`
- 工作中（本次執行）：`../../work-items/{ORCA-ID}/stage-log.md`
- 參考（每次執行）：`../../system-map/SYSTEM.md`
- 參考（每次執行）：`../../system-map/CHANGE-IMPACT.md`
- 參考（每次執行）：`../../system-map/COMPONENTS/` 中由影響查詢指名的卡片
- 參考（每次執行）：`../../system-map/INTERFACES.md`
- 參考（每次執行）：`../../system-map/DEPENDENCIES.md`
- 參考（每次執行）：`references/architecture-checklist.md`
- 參考（每次執行）：`../../knowledge/architecture-rules.md`
- 參考（每次執行）：`../../knowledge/coding-standards.md`

不要載入：無關的工作項目、整份系統地圖、上方未列出的 `knowledge/` 檔案、其他階段的參考資料、先前的對話紀錄。

若 `architecture_mode` 為 `SKIPPED`，停止：本階段不在路由中；交接給 PLANNING 並確認跳過紀錄存在。若輸入缺少或路由不清楚，停止並回報。

## 流程

1. 確認 `status: READY`、`current_stage: ARCHITECTURE` 與已核准的路由。將狀態設為 `IN_PROGRESS`，並在 `stage-log.md` 附加 `START`。
2. 閱讀需求及其驗收條件。在設計前記錄模糊之處。
3. 使用 `CHANGE-IMPACT.md` 找出受影響的元件；只開啟那些卡片、相關介面/依賴與流程卡片。引用實際的 `index.html:NN` 行號。
4. 將未知事實標記為 `NEEDS_ANALYSIS` 或 `UNKNOWN`；絕不憑空捏造系統結構。若程式碼與地圖卡片不一致，以程式碼為準；註明需要的地圖修正。
5. 依 `_templates/records/architecture.md` 撰寫 `architecture.md`。`FULL`：所有章節。`LITE`：第 1-3 節、簡短的解決方案說明、技術審查與測試策略；在檔案中註明縮減了哪些部分。
6. 更新工作項目：`updated`、狀態 `REVIEW`、`assignee: coordinator`；在 `stage-log.md` 附加 `DELIVERABLE`。
7. 執行 `node _tools/work_index.mjs` 與 `node _tools/links.mjs`。然後在關卡停止。

## 輸出

- `../../work-items/{ORCA-ID}/architecture.md`（版本化草稿 v1）
- 工作項目 frontmatter/狀態、`stage-log.md` 條目
- 實作後必須更新的系統地圖檔案清單

## 檢查

由人員（擁有者）在關卡 `G1-ARCHITECTURE` 核准具名的 `architecture.md` 版本；確切文字由接收代理寫入 `approval-log.md`。代理也會檢查架構檢查清單，並確認每個受影響元件都有引用。沒有核准列 = 不進行規劃。LITE 仍需要 G1。

若擁有者要求修訂，以確切文字記錄 `REVISION_REQUESTED`/`REJECTED` 並將狀態設為 `IN_PROGRESS`；修訂後再重新請求。
