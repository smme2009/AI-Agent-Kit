---
root: false
targets: ["*"]
description: "共用 Git 分支、操作授權與合併規範"
globs: ["**/*"]
---

# Git

- 依使用者指定或專案規範確認開發起點。除非另有要求，先建立或沿用工作分支。從遠端分支起步時先 fetch。
- 提交、推送與同步須在使用者授權範圍內。同步時保留既有提交與未提交變更。`amend` 或其他改寫歷史的操作須有明確授權。
- 本機分支與 GitHub PR 合併須建立 Merge commit。
- CHANGELOG 更新時點依專案規範。未指定時，收到合併要求後再依 PR 的最終差異補寫必要條目。使用者明確要求時可提前更新。
- 分支操作依 `git-branch` Skill，GitHub PR 合併依 `merge-pr` Skill。
