---
root: false
targets: ["*"]
description: "共用 Git 合併與 CHANGELOG 更新規範"
globs: ["**/*"]
---

# Git 合併

- 分支合併須建立 merge commit。本機合併使用 `git merge --no-ff`，
  包含將目標分支合入 PR 來源分支。
- GitHub PR 使用 Merge commit（`gh pr merge --merge`），適用於一般、發布與發布後的分支同步 PR。
  儲存庫或目標分支無法使用 Merge commit 時，回報限制並暫緩合併。
- CHANGELOG 的更新時點優先遵循各專案規範。專案未指定時，一般開發階段預設不主動修改 CHANGELOG。
  收到合併要求後，依 PR 的最終差異檢查並補寫必要條目。使用者明確要求時可提前更新。
