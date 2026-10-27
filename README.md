# AI-Agent-Config

使用 [rulesync](https://github.com/dyoshikawa/rulesync) 維護共用 AI 設定，
供其他專案取得 `.rulesync/` 來源後，產生各 AI 工具的設定檔。

## 提供內容

目前主要提供以下 skills：

| Skill | 用途 |
| --- | --- |
| `create-pr` | 撰寫 PR 內容，並透過 GitHub CLI 建立 PR。 |
| `merge-pr` | 檢查 PR 合併條件，並透過 GitHub CLI 合併。 |
| `release` | 準備版本與 CHANGELOG，接續完成發布 PR、tag 與 GitHub Release。 |

上述 skills 操作 GitHub 時，需要安裝 GitHub CLI（`gh`）並完成 `gh auth login`。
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

## 維護本專案

- 共用內容修改 `.rulesync/` 來源；`.agents/skills/` 是產生副本。
- 修改後執行 `rulesync doctor`；需要同步 Codex skills 時，使用上方的 generate 指令。
- 根目錄 `AGENTS.md` 直接維護，請勿透過產生 rules 的流程覆寫。
- 本專案的分支、提交與 CHANGELOG 規範見 [AGENTS.md](AGENTS.md)。
- 使用端相關變更見 [CHANGELOG.md](CHANGELOG.md)。
