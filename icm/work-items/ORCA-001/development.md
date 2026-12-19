# 開發紀錄 - ORCA-001

- 階段：03_DEVELOPMENT
- 依據計畫：`plan.md` v1
- 編纂者：coordinator-bk01（回溯補建，改寫自原 `docs/tasks/TASK-0002/04-implementation.md` v1；原目錄已依使用者指示於 2026-12-19 刪除，原文見 git 提交 `4f428f7`）

## 1. 摘要

依已核准設計方案 A 完成 `TASK-001`：僅將 `index.html:11` 的 `:root` token `--btn-accent: #1a1a1a;` 改為 `--btn-accent: #d95030;`（單行值變更）。四類按鈕（`.mode-switch button.active`、`.btn-primary`、`.btn-add`、`.task.current .play-btn`）在兩模式皆呈紅底白字；非按鈕 accent、休息模式綠色 accent、次要按鈕與 `#toastAction` 不變。未修改任何其他 CSS 宣告、HTML、`<script>`、儲存或依賴。產品變更現已提交於 `4f428f7`。

本紀錄為回溯補建：實作與驗證證據取自 TASK-0002 已提交文件並重新核對現行 repo 狀態，原 `BLOCKED`／`NOT TESTED` 項目維持原記錄。

## 2. 變更的檔案

| 檔案 | 變更 | 任務 | 相關元件 |
|---|---|---|---|
| `index.html` | `index.html:11` `--btn-accent: #1a1a1a;` → `--btn-accent: #d95030;`（`git show 4f428f7 -- index.html` 僅此一行；`git diff e256eda 4f428f7 --numstat -- index.html` = `1 1`） | TASK-001 | `ui-shell` |

未變更：`--accent`（`:9`）、`--accent-soft`（`:10`）、`body[data-mode="break"]`（`:21-24`）、5 處按鈕引用（`:89、:143、:190、:227、:228`）、`#ringProgress`（`:100-105`）、`#taskInput:focus`（`:188`）、`.task.current`（`:210`）、`.play-btn:hover`（`:225`）、checkbox（`:239-245`）、`#toastAction`（`:311-320`；`:312` 仍為 `background: var(--accent);`）、`button:disabled`（`:34`）、次要按鈕（`.btn-ghost:154`、`.del-btn:259`、`.btn-clear:280`）、HTML（`:337-408`）與 `<script>`（`:411-837`）。`icm/system-map` 依 OQ-6 基線未更新。

## 3. 任務索引

| 任務 | 狀態 | 實作者 | 審查者 | 證據 |
|---|---|---|---|---|
| TASK-001 | DONE | engineer-impl01 | engineer-rev01 | [TASK-001.md](tasks/TASK-001.md) |

## 4. 已執行的檢查

| 檢查 | 指令／方法 | 實際結果 | 任務 |
|---|---|---|---|
| 變更範圍（提交） | `git show 4f428f7 -- index.html` | 僅 `@@ -8,7 +8,7 @@` 之 `--btn-accent` 一行 | TASK-001 |
| 差異統計 | `git diff e256eda 4f428f7 --numstat -- index.html` | `1 1 index.html` | TASK-001 |
| 工作樹狀態 | `git diff -U0 -- index.html`、`git status --porcelain` | `index.html` 工作樹與 HEAD 一致（空 diff）；產品碼無未提交變更；工作樹變更僅回溯新增 `icm/work-items/ORCA-001/` 與重建的 `icm/_index/`、`icm/work-items/_index.md` | TASK-001 |
| token 宣告／引用 | `grep -n 'btn-accent' index.html` | 1 處宣告（`:11`）＋5 處引用（`:89、:143、:190、:227、:228`） | TASK-001 |
| 休息模式無覆寫 | `sed -n '21,24p' index.html` | `--accent: #2e8b74`、`--accent-soft: #e9f4f0`；無 `--btn-accent` | TASK-001 |
| `#toastAction` 基線 | `sed -n '312p' index.html` | `background: var(--accent);` | TASK-001 |
| WCAG 2.x 對比 | Node 實算（`L=0.2126R+0.7152G+0.0722B`） | 白字 vs `#d95030` = 4.0852:1；hover 合成 `#e85633` = 3.6144:1；對照 `#1a1a1a` = 17.4043:1、`#2e8b74` = 4.1490:1 | TASK-001 |
| 瀏覽器動態檢查 | `SMOKE-01`、`SMOKE-02`、`SMOKE-03`、`TODO-01`、`THEME-01`、`REG-01` | **NOT TESTED／BLOCKED**：本機無可用瀏覽器或 headless 工具、`DISPLAY` 未設定 | TASK-001 |

不得將未執行的檢查標記為通過；上表動態檢查未執行。

## 5. 程式碼審查結果

| 任務 | 審查者 | 結果 | 發現 |
|---|---|---|---|
| TASK-001 | engineer-rev01（≠ 實作者 engineer-impl01） | `pass` | 單行 token 變更符合核准方案 A；1 宣告＋5 引用正確；無 break 覆寫；`#toastAction` 等非範圍樣式未動；AC-4 對比揭露完整；無範圍蔓延、無產品缺陷。動態項未測已依規則標記，同意交 QA。詳見 [TASK-001.md](tasks/TASK-001.md) `## Review`。 |

## 6. 偏離、限制、後續事項

- 偏離核准計畫：無（產品變更僅 `index.html:11` 單行；回溯補建僅新增 ICM 任務文件）。
- 已知限制：本機無瀏覽器，AC-1／AC-2／AC-3／AC-6 與全部手動檢查未能實測，須於具瀏覽器環境重跑。
- 後續事項／揭露：白字對 `#d95030` 對比 4.09:1（hover 3.61:1）未達 WCAG AA 4.5:1，為使用者已核准接受項目（OQ-1(a)）；休息模式紅按鈕＋綠 accent 雙色調已接受（OQ-3）；`#toastAction` 休息模式仍為綠色（OQ-2 基線）；`icm/system-map` 文件未同步（OQ-6 基線，與 `CHANGE-IMPACT §6` 不一致）；OQ-7 未來停用狀態合成對比約 1.85:1（目前無停用邏輯）。
