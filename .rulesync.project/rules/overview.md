---
root: true
targets: ["*"]
description: "AI-Agent-Config 專案用途與維護規範"
globs: ["**/*"]
---

<!-- 產生後請勿直接修改；請維護 .rulesync/ 與 .rulesync.project/ 來源並重新產生。 -->

# 專案用途

AI-Agent-Config 使用 rulesync 維護供其他專案使用的共用 AI 設定。
使用端取得 `.rulesync/` 來源後，再產生各 AI 工具的設定檔。

本專案專屬規範維護於 `.rulesync.project/rules/overview.md`，並與共用規則合併產生
根目錄 `AGENTS.md`。本專案專屬規範優先於共用預設；不要直接修改產物。
要提供給其他專案的規範放在 `.rulesync/`。

# 檔案結構

- `.rulesync/rules/`：共用行為與開發規範。
- `.rulesync.project/`：本專案專屬來源，納入 Git，不提供給使用端。
  其中 `rules/overview.md` 在本專案產生時取代共用來源的同名檔案。
- `AGENTS.md` 與 `.agents/skills/`：由 rulesync 在本機產生，初始化步驟見 `README.md`。
- `.rulesync/skills/`：特定任務的操作流程。
- `.rulesync/subagents/`：子代理的角色與指示。
- `.rulesync/mcp.jsonc`：MCP 伺服器設定。
- `.rulesync/hooks.jsonc`：事件觸發設定。
- `.rulesync/permissions.jsonc`：工具權限設定。
- `rulesync.jsonc`：產生設定時使用的目標工具、功能與輸出位置。
  `codexcli` 位於 targets 最後，作為共用根目錄 `AGENTS.md` 的最終輸出工具。
- `CHANGELOG.md`：記錄使用端可感知的變更與遷移方式。

# 修改原則

- 共用內容避免綁定單一專案、個人路徑或特定電腦環境。
- 保留必要的 frontmatter 與設定結構。
- 工具專屬設定應標明適用工具，不假設所有工具的支援方式相同。
- 新增 MCP 或 hooks 時，說明用途、依賴與必要環境變數。

# 驗證方式

- 修改設定後執行 `rulesync doctor`。
- 需要驗證輸出時，先使用 `rulesync generate --dry-run`，
  並指定要驗證的工具與功能。
- 先在獨立暫存輸出目錄產生並檢查結果，再更新本機產物。
- 共用或本專案規則變更後，以 `rulesync generate --targets codexcli --features rules`
  讀取設定中的兩份來源，重新產生根目錄 `AGENTS.md`。
- `inputRoots` 用於 generate；其他指令的來源範圍需另外確認，
  不以 `rulesync doctor` 取代合併來源的產生驗證。
- 格式驗證不應啟動 MCP 服務或執行 hooks；
  需要測試實際行為時，另行確認測試範圍。

# 外部來源與相容性

- 引入外部內容時，記錄來源與版本或 commit，保留必要授權資訊。
- 更新外部內容前，檢查本地修改；更新後檢查差異。
- 移除、重新命名或改變共用設定行為時，評估使用端影響。
- 有不相容變更時，提供遷移說明。

# CHANGELOG

## 開發期間

- 新增、修正、移除共用功能，或改變使用方式、依賴與相容性時，
  在同一個 PR 更新 `CHANGELOG.md` 的 `Unreleased` 區段。
- 以使用端角度描述變更與影響，不直接複製 commit 清單。
  同一功能的多次調整合併成一筆，已有條目就更新，避免重複。
- 依需要使用 `Added`、`Changed`、`Fixed`、`Removed` 分類，省略空分類。
- 不相容變更以 `**BREAKING**` 標示，說明受影響的使用方式與遷移步驟；
  需要更新來源、重新產生設定或新增依賴時，提供必要指令或操作。
- 純排版、內部重構與產生副本的同步，若不影響使用端，可不記錄。
- 建立 PR 前，檢查本次差異是否需要更新 CHANGELOG；
  不為每筆 commit 或每次合併另建版本紀錄。

## 正式發布

- `develop` 用於整合開發；`master` 的每次更新都須對應一個版本發布。
- 版本規範採用 `.rulesync/skills/release/SKILL.md` 的預設，
  初始版本與 `0.x` 升版方式由使用者確認。
- 使用者要求發布且確認版本號與發布日期後，從 `develop` 建立
  `release/<版本號>`，將待發布條目移至
  `## [版本號] - YYYY-MM-DD`，最新版本放在上方，並保留空的 `Unreleased`。
- 版本文件先隨發布 PR 合併至 `master`，再於該合併 commit 建立 tag 與
  GitHub Release；兩者完成後才算發布成功，並透過 PR 將 `master` 同步回 `develop`。
- 完整發布要求包含必要的提交、推送、PR 合併、tag、Release 與分支同步；
  只要求整理 CHANGELOG 或準備發布時，不擴大為完整發布。
- 已發布紀錄只修正錯誤，不把後續變更補入舊版本。

# Git 分支

- 分支命名與 commit 格式採用共用 Git 規則的預設。
- 開發起點依使用者指定；未指定時，使用 `develop`。
- 除非使用者明確要求，先建立工作分支，不直接在 `develop` 或 `master` 開發。

# 完成回報補充

如需使用端更新來源或重新產生設定，明確列出操作方式。
