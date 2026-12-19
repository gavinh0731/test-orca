# Approval Log

Task ID: TASK-0002

| Entry | Phase | Document / Version | Decision | Exact user wording / reference | Notes |
|---|---|---|---|---|---|
| 001 | Requirement | 01-requirement.md v1 | PENDING | 「主題改為 紅色」 | 需求草稿 v1 已建立（依假設 A1–A4），等待使用者核准或回答 Q1–Q4。 |
| 002 | Requirement | 01-requirement.md v1 | APPROVED | 「批准 TASK-0002 的需求 v1」 | 使用者明確核准需求 v1（含假設 A1–A4）；Q1–Q4 未另附答案，依核准內容 A1–A4 視為已核准範圍與假設。 |
| 003 | Analysis | 02-analysis.md v1 | APPROVED | 「批准 TASK-0002 的分析 v1；OQ-1 維持 #d95030（接受 AA 未達標），其餘 OQ 保留基線」 | 使用者明確核准分析 v1，並裁決 OQ-1：(a) 維持 `#d95030`、明示接受白字對比 4.09:1 未達 WCAG AA 4.5:1（hover 約 3.61:1）；OQ-2～OQ-7 依分析建議保留基線（不改 `#toastAction`、接受休息模式雙色調、`--btn-accent` 名稱維持、既有 hover 規則維持、`icm/system-map` 文件不更新並於結案揭露）。此裁決同時構成對需求 v1 §2/§9 對比要求之變更（見 CR-001、`01-requirement-v2.md`）。 |
| 004 | Design | 03-architecture.md v1 + 04-implementation-plan.md v1 | APPROVED | 「批准 TASK-0002 的架構 v1 和實作計畫 v1」 | 使用者明確核准架構 v1 與實作計畫 v1；同意方案 A（僅改 `index.html:11` `--btn-accent: #d95030` 單行）、WI-1／WI-2 與測試策略。 |
| 005 | Verification | 05-verification.md v1 | APPROVED（結案） | 「批准 TASK-0002 結案（接受靜態驗證證據與殘留風險）」 | 使用者明確核准結案，並明示接受靜態驗證證據與殘留風險（未達 AA 對比已接受、休息模式雙色調、`#toastAction` 休息模式綠色、`icm/system-map` 未同步、AC-1／AC-2／AC-3／AC-6 與手動檢查因無瀏覽器 BLOCKED／NOT TESTED、OQ-7 停用合成對比觀察）。原 BLOCKED／NOT TESTED 項目維持原記錄，不因此改記為 PASS。 |

## State History
| State | Reason | Evidence / document | Date |
|---|---|---|---|
| RECEIVED | 收到使用者請求「主題改為 紅色」 | 使用者訊息 | 2026-12-19 |
| PENDING_REQUIREMENT_APPROVAL | 需求草稿 v1 已建立，等待核准或釐清 | docs/tasks/TASK-0002/01-requirement.md v1 | 2026-12-19 |
| PENDING_ANALYSIS_APPROVAL | 需求 v1 已獲核准，指派系統分析師產出 02-analysis.md | approval-log.md entry 002；01-requirement.md v1 | 2026-12-19 |
| PENDING_DESIGN_APPROVAL | 分析 v1 已獲核准（OQ-1 維持 `#d95030` 接受 AA 未達標；其餘 OQ 保留基線），指派架構師產出 03-architecture.md 與 04-implementation-plan.md | approval-log.md entry 003；02-analysis.md v1；01-requirement-v2.md | 2026-12-19 |
| IMPLEMENTING | 設計 v1 與實作計畫 v1 已獲核准，指派工程師實作 WI-1／WI-2 | approval-log.md entry 004；03-architecture.md v1；04-implementation-plan.md v1 | 2026-12-19 |
| PENDING_VERIFICATION | 工程師提交實作 v1（`index.html:11` 單行 token 變更）與證據，指派 QA 獨立驗證 | docs/tasks/TASK-0002/04-implementation.md v1；`git diff -- index.html` | 2026-12-19 |
| PENDING_CLOSURE_APPROVAL | QA 提交驗證 v1（CONDITIONAL PASS），等待使用者結案核准 | docs/tasks/TASK-0002/05-verification.md v1 | 2026-12-19 |
| CLOSED | 使用者明確核准結案並接受靜態驗證證據與殘留風險 | approval-log.md entry 005；05-verification.md v1 | 2026-12-19 |

## Change Requests
| ID | Requested change | Affected approved documents | Impact | Decision |
|---|---|---|---|---|
| CR-001 | OQ-1 裁決：維持紅色 `#d95030`，明示接受白字對比 4.09:1 未達 WCAG AA 4.5:1（hover 約 3.61:1）；據以調整需求 §2/§9 對比措辭 | `01-requirement.md` v1（§2、§9；不覆寫原檔，另建 `01-requirement-v2.md`） | 驗收條件 AC-7 改為「記錄實測對比並揭露未達 AA」，不再要求 ≥4.5:1 | APPROVED（entry 003，原文「批准 TASK-0002 的分析 v1；OQ-1 維持 #d95030（接受 AA 未達標），其餘 OQ 保留基線」） |
