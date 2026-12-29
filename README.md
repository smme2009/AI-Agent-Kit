# AI Agent Kit

使用 [rulesync](https://github.com/dyoshikawa/rulesync) 維護共用 AI 設定，
供其他專案取得 `.rulesync/` 來源後，產生各 AI 工具的設定檔。

## 提供內容

共用 rules：

| Rule | 用途 |
| --- | --- |
| [overview](.rulesync/rules/overview.md) | 共用根規則。 |
| [general](.rulesync/rules/general.md) | 修改原則、驗證、文件維護與完成回報。 |
| [git](.rulesync/rules/git.md) | 工作分支、Git 操作授權、合併方式與 CHANGELOG 更新時點。 |

技術棧、開發分支、Git 命名及提交訊息格式依各專案規範。分支合併一律保留 merge commit。

主要 skills：

| Skill | 用途 |
| --- | --- |
| `git-branch` | 準備工作分支、檢查遠端狀態，以及同步或合併本機分支。 |
| `commit` | 檢查差異與暫存區，依目的分批提交並撰寫 commit 訊息。 |
| `create-issue` | 從自由輸入或當前討論起草 Issue，逐步確認後透過 GitHub CLI 建立。 |
| `handle-issue` | 選擇並認領開啟中的 Issue，建立工作分支、實作並逐項核對完成條件。 |
| `interactive-form` | 供其他 skills 共用的表單呈現、操作與回傳規則。 |
| `create-pr` | 撰寫 PR 內容、確認相關 Issue、推薦標籤與負責人，並透過 GitHub CLI 建立 PR。 |
| `merge-pr` | 檢查合併條件與 CHANGELOG 的待發布條目，透過 GitHub CLI 合併，並確認已解決的 Issue 是否關閉。 |
| `release` | 準備版本與 CHANGELOG，接續完成發布 PR、tag 與 GitHub Release。 |
| `init-github-labels` | 初始化五個共用標籤、遷移同義標籤、清理未使用的標籤並回報結果。 |

`create-pr` 確認分支方向並整理差異。`merge-pr` 在合併前檢查目標分支變動的影響，
並在合併後安全對齊本機目標分支。需要回同步時，`release` 只詢問一次負責人，兩個 PR 沿用同一人，
等正式發布與遠端回同步完成後，再對齊本機分支。
兩者都會清理符合條件的本機與遠端來源分支。

操作 GitHub 的 skills 需要安裝 GitHub CLI（`gh`）並完成 `gh auth login`。
`release` 優先遵循使用端版本規範，未定義時使用 `MAJOR.MINOR.PATCH` 與 `v` 前綴 tag。

用 [`create-issue`](.rulesync/skills/create-issue/SKILL.md) 從自由描述開始，或請它整理剛討論的內容。前文足夠時，直接進入預填的初稿，再確認完成條件、選擇標籤並查看完整預覽。看過最新預覽並確認建立後，才會送出 GitHub Issue。
只安裝 `create-issue` 也能用文字完成流程。

用 [`handle-issue`](.rulesync/skills/handle-issue/SKILL.md) 從開啟中的 Issue 挑一個處理，或直接指定編號。
它依 `git-branch` 建立工作分支，實作後回報完成條件的核對結果；提交與建立 PR 由使用者決定。

## 在其他專案使用

建議使用 Node.js 26 與 npm，並安裝 Rulesync 50.x。

```sh
npm install -g 'rulesync@50.x'
```

在使用端專案根目錄執行。依[工具對照](#工具對照)將 `target` 設成所用工具的目標 ID。

```sh
target='請填入目標 ID'

# 首次使用且尚未初始化時執行
rulesync init

# 從 master 取得共用 skills
rulesync fetch smme2009/AI-Agent-Kit --ref master --path .rulesync --features skills

# 預覽後產生所選工具的 skills
rulesync generate --targets "$target" --features skills --dry-run
rulesync generate --targets "$target" --features skills
```

私有儲存庫需要具有讀取權限的 `GITHUB_TOKEN` 或 `GH_TOKEN` 環境變數。
需要固定版本時，將 `--ref master` 改成已發布的版本 tag。
若用 `--skills` 篩選，指定 `--skills create-issue,interactive-form` 可同時取得 Issue 流程及共用表單規則。

更新時重新執行 fetch 與 generate 即可；fetch 預設覆寫同名來源，
也會移除已取得 skill 目錄中遠端不存在的檔案，更新前請先檢查本地修改。

### 使用共用 rules

要沿用共用分支與提交流程，請一併取得 `git-branch` 與 `commit` Skills。
取得與預覽共用規則時，將 `target` 設成所用工具的目標 ID。

```sh
target='請填入目標 ID'
rulesync fetch smme2009/AI-Agent-Kit --ref master --path .rulesync --features rules
rulesync generate --targets "$target" --features rules --dry-run
```

fetch 會取得 `.rulesync/rules/` 內的規則，使用前請檢查來源並保留適用內容。
產生 rules 會更新所選工具的根規則檔。若已有手動維護的內容，先整合至使用端的 Rulesync 來源，
並檢查預覽結果。
確認後執行 `rulesync generate --targets "$target" --features rules`。
更新時同樣重新 fetch、預覽並產生。

### 自訂專案規則

建議將專案專屬規則放在 `.rulesync.project/rules/`，與取得的共用來源分開，
並將此目錄納入 Git。`.rulesync.project/` 是本專案建議的命名，
需在使用端的 `rulesync.jsonc` 加入以下欄位，保留其他既有設定：

```json
"inputRoots": [".rulesync", ".rulesync.project"]
```

例如建立 `.rulesync.project/rules/project.md`：

```markdown
---
root: false
targets: ["*"]
description: "本專案開發規範"
globs: ["**/*"]
---

# 專案規範

- 提交前執行專案指定的測試與格式檢查。
```

不同檔名的規則會一起產生。相同相對路徑由後面的來源整份取代。
例如 `.rulesync.project/rules/git.md` 會覆寫共用 Git 規則。
專案自訂的提交格式可寫入專案規範，`commit` Skill 會優先採用。
只想補充規範時使用不同檔名，並明確寫出專案的約定。

設定後沿用前述 generate 指令，先 `--dry-run` 再產生。
更新共用來源仍 fetch 至 `.rulesync/`，專案自訂內容維護於 `.rulesync.project/`，
工具設定檔由 Rulesync 依來源重新產生。
多來源產生方式見 [rulesync 官方文件](https://rulesync.dyoshikawa.com/guide/separate-input-root)。

### 工具對照

| 工具 | 目標 ID | 根規則檔 | Skills 目錄 |
| --- | --- | --- | --- |
| Codex | `codexcli` | `AGENTS.md` | `.agents/skills/` |
| Claude Code | `claudecode` | `CLAUDE.md` | `.claude/skills/` |

其他目標可執行 `rulesync docs reference/supported-tools` 查詢。

## 維護本專案

建議使用與 CI 相同的 Node.js 26。新的 clone 或 worktree 先在專案根目錄安裝依賴，
再依[工具對照](#工具對照)選擇目標並產生規則與 skills。

```sh
npm ci
target='請填入目標 ID'
npm exec -- rulesync generate --targets "$target" --features rules,skills
```

專案依賴限定 Rulesync 50.x，`npm ci` 會安裝 `package-lock.json` 記錄的版本。

- 根規則檔與 skills 由來源在本機產生。來源更新後，重新執行上方的產生指令。
- 共用內容修改 `.rulesync/`；本專案專屬規範修改
  [`.rulesync.project/rules/overview.md`](.rulesync.project/rules/overview.md)，兩者均納入 Git。
- 專案專屬 skills 維護於 `.rulesync.project/skills/`。修改設定後，依
  [`maintain-rulesync` skill](.rulesync.project/skills/maintain-rulesync/SKILL.md) 驗證與更新本機產物。
- `rulesync.jsonc` 的 `inputRoots` 依序讀取兩份來源；本專案的 `overview.md`
  取代共用來源的同名檔案，其餘共用規則一併產生。共用來源的原始檔案保持不變。
- 使用端依 `--path .rulesync` 取得共用內容，不會取得 `.rulesync.project/`。

推送至 `develop` 或 `master` 時，GitHub Actions 的「自動化流程」會從鎖檔安裝依賴，
再執行 `npm exec -- rulesync doctor`，並透過 Discord Webhook 發送執行成功或失敗的 Embed 通知。
請在 GitHub 儲存庫的 Settings → Secrets and variables → Actions 新增
`DISCORD_WEBHOOK_URL` Secret，填入 Discord 頻道的 Webhook URL。

使用端相關變更見 [CHANGELOG.md](CHANGELOG.md)。
