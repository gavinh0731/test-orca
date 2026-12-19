# 架構 - ORCA-001

- 版本：v1
- 模式：LITE（`ROUTE-IMPROVEMENT-LITE`；依 TASK-0002 已核准 `03-architecture.md` v1 改寫，回溯收錄）
- 依據需求：`requirement.md`（對應 TASK-0002 需求 v1＋v2；v2 僅修訂對比措辭）
- 系統地圖驗證於：commit `29049e7`，日期 `2026-12-19`（`icm/system-map` 依 OQ-6 基線未更新；實作基線 `HEAD` 為 `e256eda`，已包含 TASK-0001 的按鈕主題改黑）

## 1. 需求分析

將 `index.html` 的按鈕主題色由近黑 `#1a1a1a` 改為使用者核准的紅色 `#d95030`，範圍限按鈕主題 token `--btn-accent`；非按鈕 accent、休息模式綠色 accent、次要按鈕與 `#toastAction` 維持不變（A1–A4、OQ-2～OQ-7 基線）。單一靜態 HTML 檔、無建置、無外部請求、無 `localStorage` schema 變更。已知取捨：白字對 `#d95030` 對比實算 4.09:1（hover 約 3.61:1）未達 WCAG AA 4.5:1，使用者已於 TASK-0002 entry 003 明示接受（OQ-1(a)）。

## 2. 目前系統行為

- `:root` 主題變數位於 `index.html:8-20`；目前 `--btn-accent: #1a1a1a;`（`index.html:11`）為 TASK-0001 結果，後者已提交於 `HEAD`。
- `body[data-mode="break"]`（`index.html:21-24`）僅覆寫 `--accent: #2e8b74` 與 `--accent-soft: #e9f4f0`，不覆寫 `--btn-accent`，故兩模式按鈕目前皆為 `#1a1a1a` 白字。
- `--btn-accent` 僅宣告一次，引用 5 處全為按鈕：`.mode-switch button.active`（`index.html:89`）、`.btn-primary`（`:143`）、`.btn-add`（`:190`）、`.task.current .play-btn`（`:227-228`）。
- 非按鈕 accent 元素使用 `--accent`／`--accent-soft`：`#ringProgress`（`:100-105`）、`#taskInput:focus`（`:188`）、`.task.current`（`:210`）、`.play-btn:hover`（`:225`）、checkbox（`:239-245`）、`#toastAction`（`:311-320`，`:312` 為 `background: var(--accent)`）。
- 次要按鈕 `.btn-ghost`（`:154-163`）、`.btn-clear`（`:280-287`）、`.del-btn`（`:259-272`）、非 current `.play-btn`（`:211-224`）、`#toastClose`（`:321-327`）不依賴按鈕主題 token。地圖卡片：[ui-shell](../../system-map/COMPONENTS/ui-shell.md)、[timer-engine](../../system-map/COMPONENTS/timer-engine.md)、[todo-list](../../system-map/COMPONENTS/todo-list.md)、[toast](../../system-map/COMPONENTS/toast.md)、[CHANGE-IMPACT](../../system-map/CHANGE-IMPACT.md)。

## 3. 影響分析

| 元件（卡片） | 為何受影響 | 所需變更 |
|---|---|---|
| `ui-shell` | `:root` 按鈕主題 token 所在，四類按鈕共用 | `index.html:11` `--btn-accent` 值 `#1a1a1a` → `#d95030` |
| `timer-engine` | 模式切換由 JS 寫入 `body[data-mode]`（`:642`、初始 `:832`）；按鈕由 token 繼承 | 無 JS 變更；兩模式皆紅色（A3） |
| `todo-list` | `.task.current .play-btn` 使用 token；`.task.current` 底色等使用 `--accent-soft` | 僅 token 值變更；動態產生的按鈕自動生效，其他樣式不變 |
| `toast` | `#toastAction` 使用 `var(--accent)`，不在本 token 範圍 | 不變（OQ-2 基線）；休息模式仍為綠色，結案揭露 |
| `persistence` | 無 `localStorage` schema／鍵變更 | 無 |
| `audio-cue` | 無關 | 無 |

- 受影響介面：無 DOM id／class、API 或儲存契約變更。
- 受影響相依性：無外部依賴、無新增資源。
- 受影響流程：`focus-session`、`task-lifecycle`、`state-persistence` 行為不變。
- 受影響既有資料／相容性：無資料遷移；既有 `localStorage` 資料不受影響。
- 實作後需更新的系統地圖檔案：依 OQ-6 基線**不更新** `icm/system-map` 文件，於結案證據揭露與 `CHANGE-IMPACT §6` 的差異。

> LITE 模式說明：依範本 §3 備註，完整替代方案與長篇設計可縮減；本專案已先有 TASK-0002 完整設計，以下保留關鍵設計、替代方案與技術審查。

## 4. 解決方案設計

僅修改 `index.html:11`：`--btn-accent: #1a1a1a;` → `--btn-accent: #d95030;`。不新增選擇器、不改任何其他行或檔案。

- 專注與休息模式按鈕皆繼承 `:root` 的 `--btn-accent`（因 `body[data-mode="break"]` 未覆寫），呈現紅色 `#d95030` 底白字；`.task.current .play-btn` 背景與邊框同色（`border-color: var(--btn-accent)`，`:228`）。
- hover 規則（`.btn-primary:hover`／`.btn-add:hover` 的 `filter: brightness(1.07)`，`:153、:199`）、transition（`:151、:197`）、`:disabled`（`:34`）維持不變。
- 非按鈕 accent 元素仍使用 `--accent`／`--accent-soft`，兩模式原色不變（休息模式維持綠色 `#2e8b74`／`#e9f4f0`）。
- 邊界：休息模式為紅按鈕＋綠 accent 雙色調（已接受）；`#toastAction` 休息模式仍為綠色（基線）；未來若按鈕停用，`opacity: 0.45` 合成對比約 1.85:1（目前無停用邏輯，列觀察）。

## 5. 曾考慮的替代方案

| 選項 | 優點 | 缺點 | 決定 |
|---|---|---|---|
| 僅改 `index.html:11` `--btn-accent` 值（方案 A） | 單行最小 diff；單一來源 | 休息模式與綠色 accent 並存雙色調（已接受） | **採用** |
| 逐一改按鈕選擇器或硬編碼紅色 | 可個別控制 | 多處 diff、破壞單一 token 來源 | 否決 |
| 直接改 `--accent` 為紅色 | 影響所有 accent | 違反 A1／A4（非按鈕 accent 與休息模式綠色須不變） | 否決 |
| 在 `body[data-mode="break"]` 覆寫 `--btn-accent` | 可維持各模式不同色 | 違反 A3（兩模式按鈕皆紅色） | 否決 |
| 改採達 AA 的較深紅（如 `#c0392b`） | 白字對比 ≥4.5:1 | OQ-1 已裁決維持 `#d95030`；改色需新核准 | 否決 |
| 一併改 `#toastAction` 為 `var(--btn-accent)` | 視覺一致 | 超出核准範圍；OQ-2 裁決保留基線 | 否決 |

## 6. 技術審查

- 風險與緩解措施：
  - 誤改 `--accent`／`--accent-soft` 或新增 break 覆寫 → 僅改 `index.html:11`，以 `git diff` 單行確認與 AC-3 靜態核對。
  - WCAG AA 未達標（4.09:1、hover 3.61:1）→ 已於 OQ-1(a) 明示接受，於驗證與結案證據揭露，不宣稱合規。
  - 休息模式雙色調被誤判為缺陷 → 已於 OQ-3 接受，於驗證兩模式確認。
  - `#toastAction` 休息模式仍綠、`icm/system-map` 未更新 → 基線，結案揭露。
  - 無瀏覽器環境 → 動態項僅能標 `NOT TESTED`／`BLOCKED`，不得以推論標 PASS（見測試策略）。
- 測試策略（依 `manual-test-checklist.md`）：`SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01`；輔以 `git diff`／`grep` 靜態審查與 WCAG 2.x 公式重算對比。可於無瀏覽器環境執行者為靜態檢查與對比計算；需瀏覽器之 computed style／互動／console／Network 項若環境不可用須標 `NOT TESTED`。
- 回滾／復原：將 `index.html:11` 改回 `#1a1a1a` 即完全還原；無資料遷移或外部狀態。
- 待解問題：無（OQ-1～OQ-7 已於 TASK-0002 approval-log 裁決）。原始設計文件：原 `docs/tasks/TASK-0002/03-architecture.md` v1、`04-implementation-plan.md` v1（該目錄已依使用者指示於 2026-12-19 刪除，原文見 git 提交 `4f428f7`）。
