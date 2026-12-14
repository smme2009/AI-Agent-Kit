# Issue 表單操作

依當前環境的介面規格呈現表單。支援 HTML 且可執行 JavaScript 時，可用內附的 Node.js 程式產生表單。將當前階段與欄位寫入 JSON 檔，再執行下列命令。

```sh
node "$skill_dir/scripts/render-form.mjs" "$form_input" "$form_output"
```

依對話介面的規格選擇可呈現的輸出位置，使用每次顯示專用的 `.html` 檔名。命令會印出本次表單識別碼。使用內建瀏覽器時，加上 `--document` 產生可獨立開啟的頁面，使用環境支援的方式開啟該頁面。若可用的表單介面接受其他格式，依其規格建立等效控制項，保留相同的階段與回傳資料。

| `stage` | 要傳入的欄位 | 表單送回的 `action` |
| --- | --- | --- |
| `intake` | `description`，初次可省略。 | `draft` |
| `draft` | `background`、`expected`、`reproduction`。 | `revise-draft` 或 `approve-draft` |
| `criteria` | `criteria`，字串陣列。 | `review-criteria` |
| `preview` | `repository`、`title`、`body`，皆為最終發布內容。 | `revise-preview` 或 `create` |

Issue 表單以 JSON 物件送回 `viewId`、`stage`、`action` 與 `values`。`preview` 的 `create` 動作只有在儲存庫、標題及內文皆與最新預覽一致時才可用於發布。保留發布結果，避免重複執行同一預覽。

## 接上當前介面的回傳功能

查閱目前介面提供的回傳方式。若 HTML 表單可透過介面提供的 JavaScript API 直接回傳或預填訊息，將對應的接合程式寫到暫存 JavaScript 檔，並以 `--bridge "$form_bridge"` 傳給產生程式。接合程式從目前環境的操作說明實作，表單內容與使用者輸入只放在 JSON 檔。

接合程式是函式主體，回傳物件並提供當前環境支援的方法。兩種方法都接收 `{ title, prompt }`，其中 `prompt` 是可直接送出的完整訊息。

- `send` 呼叫介面提供的直接回傳功能。
- `prefill` 呼叫介面提供的預填功能，將訊息放入當前對話輸入框供使用者送出。

介面接受請求時，方法正常完成。已確認無法使用且沒有回傳或預填時，回傳 `false`，表單會嘗試下一種方式。使用者取消時回傳 `"cancelled"`，結束這次回傳。遇到結果不明的錯誤時，擲出錯誤，表單會顯示可複製訊息並提醒先確認對話中的送出狀態。未提供接合程式時，內附表單會直接使用文字框與複製按鈕。若介面已透過原生表單交回資料，可直接沿用該回傳方式。
