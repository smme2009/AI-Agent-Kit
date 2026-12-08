# AI-Agent-Config

使用 [rulesync](https://github.com/dyoshikawa/rulesync) 維護共用 AI 設定，
供其他專案取得 `.rulesync/` 來源後，產生各 AI 工具的設定檔。

## 提供內容

共用 rules：

| Rule | 用途 |
| --- | --- |
| [overview](.rulesync/rules/overview.md) | 共用根規則。 |
| [general](.rulesync/rules/general.md) | 修改原則、驗證與完成回報。 |
| [git](.rulesync/rules/git.md) | 分支建立、命名與遠端同步。 |
| [git-merge](.rulesync/rules/git-merge.md) | 合併方式與 CHANGELOG 更新時點。 |
| [documentation](.rulesync/rules/documentation.md) | 文件同步與精簡撰寫原則。 |

技術棧、開發分支、Git 命名及提交訊息格式依各專案規範。分支合併一律保留 merge commit。

主要 skills：

| Skill | 用途 |
| --- | --- |
| `commit` | 檢查差異與暫存區，依目的分批提交並撰寫 commit 訊息。 |
| `create-pr` | 撰寫 PR 內容、推薦標籤與負責人，並透過 GitHub CLI 建立 PR。 |
| `merge-pr` | 檢查合併條件與 CHANGELOG 的待發布條目，並透過 GitHub CLI 合併。 |
| `release` | 準備版本與 CHANGELOG，接續完成發布 PR、tag 與 GitHub Release。 |
| `init-github-labels` | 初始化五個共用標籤、遷移同義標籤、清理未使用的標籤並回報結果。 |

`create-pr` 確認分支方向並整理差異。`merge-pr` 在合併前檢查目標分支變動的影響，
並在合併後安全對齊本機目標分支。需要回同步時，`release` 只詢問一次負責人，兩個 PR 沿用同一人，
等正式發布與遠端回同步完成後，再對齊本機分支。
兩者都會清理符合條件的本機與遠端來源分支。

操作 GitHub 的 skills 需要安裝 GitHub CLI（`gh`）並完成 `gh auth login`。
`release` 優先遵循使用端版本規範，未定義時使用 `MAJOR.MINOR.PATCH` 與 `v` 前綴 tag。

## 在其他專案使用

先安裝 rulesync（以下方式需要 Node.js 與 npm）：

```sh
npm install -g rulesync
```

在使用端專案根目錄執行，以下以 Codex 的 skills 為例：

```sh
# 首次使用且尚未初始化時執行
rulesync init

# 從 master 取得共用 skills
rulesync fetch smme2009/AI-Agent-Config --ref master --path .rulesync --features skills

# 預覽後產生 Codex 使用的 skills
rulesync generate --targets codexcli --features skills --dry-run
rulesync generate --targets codexcli --features skills
```

私有儲存庫需要具有讀取權限的 `GITHUB_TOKEN` 或 `GH_TOKEN` 環境變數。
使用其他工具時，可將 `codexcli` 改為 `claudecode` 或 `opencode`。
需要固定版本時，將 `--ref master` 改成已發布的版本 tag。

更新時重新執行 fetch 與 generate 即可；fetch 預設覆寫同名來源，
也會移除已取得 skill 目錄中遠端不存在的檔案，更新前請先檢查本地修改。

### 使用共用 rules

提交步驟與預設訊息格式由 `commit` Skill 提供。使用共用 rules 的專案可一併取得該 Skill。
需要共用 rules 時，另行取得並預覽：

```sh
rulesync fetch smme2009/AI-Agent-Config --ref master --path .rulesync --features rules
rulesync generate --targets codexcli --features rules --dry-run
```

fetch 會取得 `.rulesync/rules/` 內的規則，使用前請檢查來源並保留適用內容。
產生 rules 會更新工具的根規則檔（例如 Codex 的 `AGENTS.md`）；
若已有手動維護的內容，先整合至使用端的 rulesync 來源，並檢查預覽結果。
確認後執行 `rulesync generate --targets codexcli --features rules`。
其他工具請替換 target；更新時同樣重新 fetch、預覽並產生。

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
例如 `.rulesync.project/rules/git.md` 會覆寫共用的分支與 Git 操作授權規則。
專案自訂的提交格式可寫入專案規範，`commit` Skill 會優先採用。
只想補充規範時使用不同檔名，並明確寫出專案的約定。

如果原本以 `.rulesync.project/rules/git.md` 覆寫整份 Git 規則，更新時請將自訂的合併章節
移至同目錄下的 `git-merge.md`。分支與操作授權可放在 `git.md`。

設定後沿用前述 generate 指令，先 `--dry-run` 再產生。
更新共用來源仍 fetch 至 `.rulesync/`，專案自訂內容維護於 `.rulesync.project/`，
不直接修改產生的 `AGENTS.md` 等檔案。
多來源產生方式見 [rulesync 官方文件](https://rulesync.dyoshikawa.com/guide/separate-input-root)。

## 維護本專案

新 clone 或 worktree 在首次開啟 Codex 前，先在專案根目錄產生規則與技能：

```sh
rulesync generate --targets codexcli --features rules,skills
```

- 根目錄 `AGENTS.md` 與 `.agents/skills/` 由 Git 忽略，在本機產生。來源更新後，
  重新執行上方指令。
- 共用內容修改 `.rulesync/`；本專案專屬規範修改
  [`.rulesync.project/rules/overview.md`](.rulesync.project/rules/overview.md)，兩者均納入 Git。
- `rulesync.jsonc` 的 `inputRoots` 依序讀取兩份來源；本專案的 `overview.md`
  取代共用來源的同名檔案，其餘共用規則一併產生。共用來源的原始檔案保持不變。
- Codex 與 OpenCode 共用根目錄 `AGENTS.md`；設定將 `codexcli` 放在 targets 最後，
  讓完整產生與 `--check` 均以包含所有共用規則的 Codex 輸出為準。
- 使用端依 `--path .rulesync` 取得共用內容，不會取得 `.rulesync.project/`。
- 修改後執行 `rulesync doctor`；`inputRoots` 用於 generate，
  專案來源還需以下列暫存產生流程驗證，不只依賴 doctor。

以下以 Codex rules 為例，先預覽，再於獨立暫存目錄產生與檢查：

```sh
rulesync doctor
task_output=$(mktemp -d)
rulesync generate --targets codexcli --features rules --output-roots "$task_output" --dry-run
rulesync generate --targets codexcli --features rules --output-roots "$task_output"
# 檢查 "$task_output/AGENTS.md"，確認後更新本機產物
rulesync generate --targets codexcli --features rules
```

上述指令會讀取設定中的兩份來源；驗證其他工具時替換 target。
需要同步 Codex skills 時，使用前述 `--features skills` 指令。
格式驗證不啟動 MCP 或執行 hooks，暫存產物不提交。
使用端相關變更見 [CHANGELOG.md](CHANGELOG.md)。
