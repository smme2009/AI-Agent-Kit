# Changelog

本檔記錄影響使用端的共用 AI 設定變更。尚未正式發布的內容列於 `Unreleased`。

## [Unreleased]

### Added

- 新增 `create-pr` skill，透過 GitHub CLI 建立 PR，提供繁體中文內容範本、
  章節 emoji 與如實的 AI 協助標示規範。操作 GitHub 前需安裝並登入 `gh`。
- 新增 `merge-pr` skill，透過 GitHub CLI 檢查合併條件、選擇合併方式，
  並核對來源 commit 後合併 PR。操作 GitHub 前需安裝並登入 `gh`。
- 引入官方 `rulesync` skill，提供共用 AI 設定的產生與同步操作指引。
