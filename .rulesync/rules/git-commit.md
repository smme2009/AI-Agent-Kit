---
root: false
targets: ["*"]
description: "共用 Git 提交與訊息格式規範"
globs: ["**/*"]
---

# Git Commit

## 提交原則

- 僅在使用者要求時執行 commit。
- 提交前檢查差異與暫存區，只納入本次任務相關變更。
- 每個 commit 聚焦一個目的，並完成相關驗證。
- 未經使用者要求，不執行 push、amend 或改寫歷史。

## 訊息格式

優先遵循專案的 commit 規範；未定義時，採用以下格式。

使用 `<type>: <摘要>`，不加 scope 或括號。
摘要使用繁體中文，描述實際變更。

Type：

- feat：新增功能、規則、skill 或設定能力。
- fix：修正錯誤。
- docs：更新說明文件。
- refactor：重整結構，不改變行為。
- chore：更新依賴、外部來源、工具版本或維護設定。

範例：

- feat: 新增資料匯出功能
- fix: 修正設定檔讀取錯誤
- docs: 補充安裝方式

不相容變更使用 `!` 標示，例如 `feat!: 調整設定格式`，
並在內文以 `BREAKING CHANGE:` 說明影響與遷移方式。
