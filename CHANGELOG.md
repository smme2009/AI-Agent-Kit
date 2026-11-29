# Changelog

本檔記錄影響使用端的共用 AI 設定變更。尚未正式發布的內容列於 `Unreleased`。

## [Unreleased]

### Changed

- 一般 PR 的 CHANGELOG 檢查集中於 `merge-pr`，在合併前依 PR 的最終差異與專案慣例執行。
  若 PR 缺少必要條目，會先指出應補的內容，待更新納入 PR 後再合併。
  正式版本與日期章節仍由 `release` 在準備發布 PR 時整理。
  更新技能來源後，執行 `rulesync generate --targets codexcli --features skills` 重新產生。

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
