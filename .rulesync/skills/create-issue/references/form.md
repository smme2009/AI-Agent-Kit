# Issue 表單操作

介面支援 HTML 和 JavaScript 時，將 `stage` 與該階段欄位寫入 JSON 檔，再執行下列命令。

```sh
node "$skill_dir/scripts/render-form.mjs" "$form_input" "$form_output"
```

每次顯示使用新的 `.html` 檔名，命令會印出 `viewId`。預設產生 HTML 片段，加上 `--document` 可產生獨立頁面。使用原生表單等其他介面時，沿用下列階段、欄位及動作。

| `stage` | 要傳入的欄位 | 表單送回的 `action` |
| --- | --- | --- |
| `intake` | `description` 可省略以顯示空白表單，送出前必填。 | `draft` |
| `draft` | `background`、`expected` 必填，`reproduction` 選填。 | `revise-draft` 或 `approve-draft` |
| `criteria` | `criteria` 為字串陣列，可為空。 | `review-criteria` |
| `preview` | `repository`、`title`、`body` 必填。`labels` 為字串陣列，選填，省略或空陣列表示不加標籤。 | `revise-preview` 或 `create` |

表單回傳 `{ viewId, stage, action, values }`。處理 `create` 前，核對表單識別碼、儲存庫、標籤、標題及內文皆與最新預覽一致，並記錄發布結果以防重複建立。

## 接上對話回傳

若介面提供回傳 API，把接合程式寫入暫存 JavaScript 檔，再加上 `--bridge "$form_bridge"`。接合程式是非同步函式的主體，回傳含下列方法的物件。資料留在 JSON 檔，兩種方法都接收 `{ title, prompt }`，`prompt` 是完整回傳訊息。

- `send` 直接回傳至目前對話。
- `prefill` 預填對話輸入框，由使用者送出。

方法成功時正常完成，使用者取消時回傳 `"cancelled"`。確認未回傳或預填時回傳 `false`，表單依 `send`、`prefill`、複製訊息的順序遞補。結果不明時擲出錯誤，讓表單提醒使用者先確認對話中的送出狀態。未提供接合程式時，送出表單會顯示可複製的訊息。
