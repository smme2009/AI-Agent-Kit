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
2. 依變更範圍選擇功能。先在暫存目錄依 `rulesync.jsonc` 設定的目標順序預覽並產生，
   再以 `--check` 確認完整產物已同步。

   ```sh
   task_output=$(mktemp -d)
   npm exec -- rulesync generate --features rules,skills --output-roots "$task_output" --dry-run
   npm exec -- rulesync generate --features rules,skills --output-roots "$task_output"
   npm exec -- rulesync generate --features rules,skills --output-roots "$task_output" --check
   ```

3. 檢查暫存輸出及預覽列出的移除項目。規則變更時，確認根規則檔與相關規則包含預期內容。
   若要確認單一目標的輸出，在另一個暫存目錄加上 `--targets "$target"` 產生，並將 `target`
   設為要檢查的目標 ID。Skill 變更時，檢查各工具 skills 目錄中的 `SKILL.md` 及附屬檔案。
4. 驗證通過後，依本機使用的工具設定 `target`，預覽並重新產生本機產物。

   ```sh
   target='請填入目標 ID'
   npm exec -- rulesync generate --targets "$target" --features rules,skills --dry-run
   npm exec -- rulesync generate --targets "$target" --features rules,skills
   ```

格式驗證期間不啟動 MCP 服務或執行 hooks。暫存與本機產物由來源重新產生，提交時只納入來源與相關文件。
