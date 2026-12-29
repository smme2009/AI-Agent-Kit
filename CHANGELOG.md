# Changelog

本檔記錄影響使用端的共用 AI 設定變更。尚未正式發布的內容列於 `Unreleased`。

## [Unreleased]

## [0.7.0] - 2026-12-29

### Added

- 新增 `handle-issue` skill，可從開啟中的 Issue 選擇或指定編號，確認負責人、建立工作分支，
  實作後逐項核對完成條件。建立分支前若有未提交變更，會先詢問處理方式。以 `--skills` 篩選時，
  一併指定 `git-branch` 與 `commit`。

### Changed

- `create-pr` skill 不再要求在 PR 說明末尾加上 AI 協助標示。仍需揭露的使用端專案，
  可在自己的 AGENTS.md、貢獻指南或 PR 範本中規定。
- `create-pr` 建立 PR 前會找出相關的開啟中 Issue，詢問要標示為解決、只附連結或不連結。
- `create-issue` 在完整預覽前查詢目標儲存庫的既有標籤，推薦並詢問後於建立時套用；
  已指定標籤或要求略過時不重複詢問。預覽表單的 `preview` 階段新增選填的 `labels` 欄位。
- `merge-pr` 在 PR 合併後檢查其解決的 Issue，仍開啟時詢問是否關閉，並在完成回報說明結果。

### Fixed

- `merge-pr` 遇到沒有 CHANGELOG 且未規定是否維護的專案時，若 PR 影響使用端，會在合併前詢問是否建立，
  不再未經詢問就略過；完成回報一併說明 CHANGELOG 處理結果。共用 Git 規則同步補上此要求。

## [0.6.3] - 2026-12-22

### Added

- 本專案推送至 `develop` 或 `master` 時執行 Rulesync 驗證，並透過 Discord Webhook 發送執行結果、
  來源、觸發者、執行紀錄與時間等通知資訊。維護此流程須設定 `DISCORD_WEBHOOK_URL` Repository Secret，
  設定方式見 README。

## [0.6.2] - 2026-12-17

### Changed

- 本專案用 npm 鎖檔固定 Rulesync 50.x 的實際版本，維護時先執行 `npm ci`。
  其他專案可用 `npm install -g 'rulesync@50.x'` 將 Rulesync 維持在 50 系列。
- 共用 skills 採用通用範例，README 提供目標 ID 與產物路徑對照。本專案預設產生表列目標，
  使用端可依所用工具指定 `--targets`。

## [0.6.1] - 2026-12-16

### Changed

- 儲存庫更名為 AI Agent Kit。使用端下次執行 `rulesync fetch` 更新共用 rules 或 skills 時，
  可將來源改為 `smme2009/AI-Agent-Kit`。

## [0.6.0] - 2026-12-15

### Added

- 新增 `create-issue` skill，可從自由描述或既有對話起草 Issue。前文充足時直接預填初稿，
  經確認完成條件與完整預覽後，以 GitHub CLI 建立。
- 新增 `interactive-form` skill，讓其他 skills 共用表單呈現、操作與回傳規則，並支援文字問答。

### Changed

- **BREAKING** 完整發布需要回同步 PR 時，`release` 只詢問一次負責人，發布 PR 與回同步 PR 沿用同一個帳號。
  需要連續執行的發布流程，請預先指定能在兩個 PR 被指派的共同負責人。
- **BREAKING** 分支命名、同步步驟與提交格式移至 `git-branch` 和 `commit` skills，縮短產生的共用規則。
  若原本只同步 rules，請一併取得這兩個 skills，以沿用共用流程與格式。
- 不相容變更的 commit 標題使用一般格式，影響與遷移方式以內文的 `BREAKING CHANGE:` 說明。
- 文件維護規則併入 `general.md`，共用規則來源從 4 份減為 3 份。

## [0.5.0] - 2026-12-06

### Added

- 新增 `init-github-labels` skill，初始化五個通用 GitHub 標籤及繁體中文說明，
  遷移同義標籤、清理未使用的標籤，並回報處理結果。

### Changed

- **BREAKING** `create-pr` 在有適用標籤且未指定時，會推薦儲存庫現有標籤並等待選擇。
  需要連續執行的流程可預先指定標籤或要求略過。
- **BREAKING** `create-pr` 在未指定負責人時，會在建立 PR 前提供建議人選、其他 GitHub 帳號或略過指派的選項。
  需要連續執行的流程可預先指定負責人或要求略過指派。
- 共用 Git 規則預設在收到合併要求後，依 PR 的最終差異補寫必要的 CHANGELOG 條目。
  各專案的更新時點優先，使用者也可明確要求提前更新。

## [0.4.0] - 2026-12-06

### Changed

- **BREAKING** 明確要求合併或完整發布時，`merge-pr` 與 `release` 會同步本機分支，
  並清理符合條件的本機與遠端來源分支。一般 PR 合併後對齊本機目標分支。
  完整發布則等正式發布與專案要求的回同步完成後，再對齊本機發布與開發分支。
  若目前位於符合清理條件的來源分支，會先切回已同步的目標或開發分支，再清理來源分支。
  需要保留來源分支或目前簽出時，請在要求合併或發布時明確指定。

## [0.3.0] - 2026-11-29

### Changed

- `create-pr` 按需更新目標分支資訊，由 `merge-pr` 在合併前檢查目標分支變動與待發布條目。
  明確要求合併時，`merge-pr` 會單獨提交並推送必要的 CHANGELOG 更新，再以新提交重新檢查合併條件。
- **BREAKING** 共用 Git 規範、`merge-pr` 與 `release` 一律保留 merge commit。
  本機使用 `git merge --no-ff`，GitHub PR 使用 Merge commit。使用端若採用線性歷史，
  須調整儲存庫、目標分支或合併佇列的設定，允許 Merge commit 後再執行合併。
- 共用根規則改為繁體中文，技術棧、開發流程與驗證方式依使用端專案既有規範。

### Removed

- 移除 `project-context` 和 `planner` 初始化範例。更新共用來源後，
  若尚有舊範例，移除對應的本機 Rulesync 來源，再重新產生技能與子代理。

## [0.2.0] - 2026-10-29

### Added

- 新增 `general`、`git`、`documentation` 共用 rules，提供修改與驗證原則、
  Git 分支與提交規範，以及文件同步要求；Git 命名與訊息格式優先遵循使用端規範。
  建立分支前須更新並確認遠端起點，區分本地與遠端同步狀態，避免使用過期分支。
  只使用 skills 的專案不受影響。採用時執行
  `rulesync fetch smme2009/AI-Agent-Config --ref master --path .rulesync --features rules`，
  檢查取得的規則後，以 `rulesync generate --targets codexcli --features rules --dry-run`
  預覽，再移除 `--dry-run` 產生；其他工具請替換 target。
  產生前須將既有手動根規則整合至使用端來源，避免覆寫遺失。
  專案自訂規範建議存放於 `.rulesync.project/rules/` 並納入 Git，
  在 `rulesync.jsonc` 設定 `inputRoots` 合併共用與專案來源；操作方式見 README。

### Fixed

- 補強 `create-pr` 與 `merge-pr` skills 的遠端來源與目標確認，以及目標分支變動後的
  CHANGELOG、版本與產物檢查；只使用 skills 的專案也會執行這些步驟。
  更新 skills 來源後，先以 `rulesync generate --targets codexcli --features skills --dry-run`
  預覽，再移除 `--dry-run` 產生；其他工具請替換 target。

## [0.1.0] - 2026-10-28

### Added

- 新增 `release` skill，統籌版本準備、發布 PR、tag 與 GitHub Release，
  支援中斷後續作；優先遵循使用端版本規範，未定義時使用
  `MAJOR.MINOR.PATCH` 與 `v` 前綴 tag。操作 GitHub 前需安裝並登入 `gh`。
  更新來源後，執行 `rulesync generate --targets codexcli --features skills`
  產生 Codex skill；其他工具請替換 target。
- 新增 `create-pr` skill，透過 GitHub CLI 建立 PR，提供繁體中文內容範本、
  章節 emoji 與如實的 AI 協助標示規範。操作 GitHub 前需安裝並登入 `gh`。
- 新增 `merge-pr` skill，透過 GitHub CLI 檢查合併條件、選擇合併方式，
  並核對來源 commit 後合併 PR。操作 GitHub 前需安裝並登入 `gh`。
- 引入官方 `rulesync` skill，提供共用 AI 設定的產生與同步操作指引。
