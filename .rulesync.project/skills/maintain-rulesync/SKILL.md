---
name: maintain-rulesync
description: >-
  維護 AI Agent Kit 的 Rulesync 來源。適用於修改共用或專案專屬的規則、
  skills 或其他 Rulesync 設定，以及驗證並重新產生工具設定。
targets: ["*"]
---

# 維護本專案的 Rulesync 設定

在專案根目錄操作。若尚未安裝專案依賴，先執行 `npm ci`。
將共用內容放在 `.rulesync/`，本專案專屬內容放在
`.rulesync.project/`。`generate` 依 `rulesync.jsonc` 的 `inputRoots` 讀取兩份來源，
後者會完整覆寫同名規則或 skill 目錄。

## 驗證與重新產生

1. 執行 `npm exec -- rulesync doctor` 檢查設定。合併兩份來源的結果另以 `generate` 驗證。
2. 依變更範圍指定工具與功能。在獨立暫存目錄先用 `--dry-run` 預覽，再產生實際輸出。以下以 Codex 的 rules 和 skills 為例。

   ```sh
   task_output=$(mktemp -d)
   npm exec -- rulesync generate --targets codexcli --features rules,skills --output-roots "$task_output" --dry-run
   npm exec -- rulesync generate --targets codexcli --features rules,skills --output-roots "$task_output"
   ```

3. 檢查暫存輸出及預覽列出的移除項目。規則變更時確認 `AGENTS.md` 包含預期的專案與共用規則。Skill 變更時檢查 `.agents/skills/<名稱>/SKILL.md` 及其附屬檔案。
4. 驗證通過後，以相同的 target 和 feature 預覽本機產物，再重新產生。執行 `generate --check` 確認產物已同步。

   ```sh
   npm exec -- rulesync generate --targets codexcli --features rules,skills --dry-run
   npm exec -- rulesync generate --targets codexcli --features rules,skills
   npm exec -- rulesync generate --targets codexcli --features rules,skills --check
   ```

格式驗證期間不啟動 MCP 服務或執行 hooks。暫存與本機產物由來源重新產生，提交時只納入來源與相關文件。
