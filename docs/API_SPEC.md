# Image Processor — API Specification

**Version:** 1.0 (MVP)  
**Status:** Ready for implementation  
**Base URL (development):** `http://localhost:3000`  
**Authentication:** None

---

## 1. Overview

本 API 提供單張圖片上傳、壓縮與轉換為 WebP，以及圖片預覽與下載功能。

### 1.1 API Endpoints

| Method | Endpoint | 用途 | 成功狀態碼 | 成功回應 |
|---|---|---|---|---|
| `GET` | `/health` | 確認 Server 正常回應 | `200 OK` | JSON |
| `POST` | `/images` | 上傳、處理並儲存圖片 | `201 Created` | JSON |
| `GET` | `/images/:id` | 預覽處理後圖片 | `200 OK` | WebP binary |
| `GET` | `/images/:id/download` | 下載處理後圖片 | `200 OK` | WebP binary |

### 1.2 共通約定

- 不需要身分驗證。
- 圖片識別碼 `id` 使用 UUID。
- `:id` 表示 URL 中的動態路由參數；實際請求須以 UUID 取代。
- 成功建立圖片後，API 回傳完整（absolute）預覽與下載 URL。
- 圖片自處理完成並儲存後保留 **24 小時**。不存在或已過期的圖片回傳 `404 Not Found`。
- 錯誤回應使用 JSON；成功的圖片預覽與下載回應使用 WebP binary。
- 未經身分驗證的使用者，只要取得有效圖片 URL，即可在圖片尚未過期時存取該圖片。

---

## 2. GET `/health`

### 2.1 用途

確認 Express Server 已啟動，且能正常接收與回應 HTTP 請求。

此 API 僅檢查服務基本運作狀態，不檢查圖片處理功能、檔案儲存狀態或其他外部依賴。

### 2.2 Request

**HTTP Method:** `GET`  
**Endpoint:** `/health`  
**Authentication:** 無  
**Path / Query Parameters:** 無  
**Request Body:** 無

### 2.3 Success Response

**HTTP Status:** `200 OK`  
**Content-Type:** `application/json`

```json
{
  "status": "ok",
  "service": "image-optimizer"
}
```

| 欄位 | 類型 | 說明 |
|---|---|---|
| `status` | String | 服務正常回應時為 `ok` |
| `service` | String | 服務識別名稱，固定為 `image-optimizer` |

### 2.4 Error Response

本 API 不執行額外的健康檢查邏輯，因此不定義特定的業務錯誤。

若 Server 無法啟動或無法接收 HTTP 請求，Client 可能遇到連線失敗或逾時，而非收到 API JSON 回應。

若請求處理過程發生非預期錯誤，使用共通錯誤格式：

**HTTP Status:** `500 Internal Server Error`  
**Content-Type:** `application/json`

```json
{
  "status": "error",
  "message": "系統錯誤"
}
```

### 2.5 Health Check Scope

- 僅確認 Express Server 能正常回應 HTTP 請求。
- 不檢查 Sharp、Multer 或圖片儲存功能。
- 不需要讀取或寫入任何檔案。
- 不需要資料庫或外部服務。
- 不代表其他 API 一定能正常運作。

## 3. POST `/images`

### 3.1 用途

上傳圖片，依參數調整圖片大小與品質，轉換為 WebP 格式，並儲存至本機 `outputs/<UUID>.webp`。

### 3.2 Request

**Content-Type:** `multipart/form-data`  
**Authentication:** 無  
**Path / Query Parameters:** 無

| 欄位 | 類型 | 必填 | 預設值 | 驗證規則 |
|---|---|---|---|---|
| `file` | File | 是 | — | 最大 5 MiB（5,242,880 bytes）；支援 PNG、JPEG/JPG、WebP |
| `quality` | Integer | 否 | `80` | 1–100 的整數 |
| `max_width` | Integer | 否 | `1200` | 1–10000 的整數 |

> `multipart/form-data` 的文字欄位在後端接收時通常為字串，須先進行嚴格數值驗證，再轉換為數字。
>
> 檔案類型應以實際圖片內容確認，不應只信任副檔名或上傳時宣告的 MIME Type。

### 3.3 Image Processing Rules

- 輸出格式一律為 **WebP**。
- 根據 `quality` 設定輸出品質。
- 當原始寬度大於 `max_width` 時，等比例縮小。
- 當原始寬度小於或等於 `max_width` 時，不放大圖片。
- 保持原始長寬比例，不裁切。
- 檔案必須能成功解析為支援的圖片格式，否則拒絕處理。
- 成功處理後，使用 UUID 產生唯一檔名，避免不同上傳檔案互相覆蓋。

### 3.4 Success Response

**HTTP Status:** `201 Created`  
**Content-Type:** `application/json`

```json
{
  "status": "success",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "original_size": 2048000,
    "output_size": 512000,
    "saved_percent": 75,
    "preview_url": "http://localhost:3000/images/550e8400-e29b-41d4-a716-446655440000",
    "download_url": "http://localhost:3000/images/550e8400-e29b-41d4-a716-446655440000/download"
  }
}
```

| 欄位 | 類型 | 說明 |
|---|---|---|
| `status` | String | 成功時為 `success` |
| `data.id` | UUID (String) | 圖片唯一識別碼 |
| `data.original_size` | Integer | 原始檔案大小，單位 bytes |
| `data.output_size` | Integer | 輸出檔案大小，單位 bytes |
| `data.saved_percent` | Number | 檔案大小變化百分比，四捨五入至小數點後兩位 |
| `data.preview_url` | URL (String) | 完整圖片預覽網址，格式：`{BASE_URL}/images/{id}` |
| `data.download_url` | URL (String) | 完整圖片下載網址，格式：`{BASE_URL}/images/{id}/download` |

**`saved_percent` 計算公式：**

```text
(original_size - output_size) / original_size * 100
```

> 如果轉檔後的檔案比原始檔案更大，`saved_percent` 可以是負數。

**BASE_URL：** 開發環境使用 `http://localhost:3000`；正式部署時由環境設定決定，不將 `localhost` 寫死在程式中。

### 3.5 Error Response

**Content-Type:** `application/json`

```json
{
  "status": "error",
  "message": "未上傳圖片"
}
```

| 錯誤原因 | HTTP Status | `message` |
|---|---|---|
| 未上傳圖片 | `400 Bad Request` | 未上傳圖片 |
| 圖片超過 5 MiB | `413 Payload Too Large` | 圖片超過 5 MiB |
| 不支援的圖片格式 | `400 Bad Request` | 不支援此檔案類型 |
| 圖片損壞或無法解析 | `400 Bad Request` | 圖片無法讀取或格式無效 |
| `quality` 不符合要求 | `400 Bad Request` | quality 必須為 1–100 的整數 |
| `max_width` 不符合要求 | `400 Bad Request` | max_width 必須為 1–10000 的整數 |
| 路由不存在 | `404 Not Found` | 無此路由 |
| 其他非預期錯誤 | `500 Internal Server Error` | 系統錯誤 |

---

## 4. GET `/images/:id`

### 4.1 用途

透過 UUID 預覽已處理完成且尚未過期的 WebP 圖片。

### 4.2 Request

**Authentication:** 無  
**Path Parameter:** `id`（UUID）  
**Request Body:** 無

### 4.3 Success Response

**HTTP Status:** `200 OK`  
**Response Body:** WebP binary data

**Response Headers:**

```http
Content-Type: image/webp
Content-Disposition: inline
```

### 4.4 Error Response

**Content-Type:** `application/json`

```json
{
  "status": "error",
  "message": "圖片不存在或已過期"
}
```

| 錯誤原因 | HTTP Status | `message` |
|---|---|---|
| UUID 格式錯誤 | `400 Bad Request` | 圖片 ID 格式錯誤 |
| 圖片不存在或已過期 | `404 Not Found` | 圖片不存在或已過期 |
| 路由不存在 | `404 Not Found` | 無此路由 |
| 讀取圖片發生非預期錯誤 | `500 Internal Server Error` | 系統錯誤 |

---

## 5. GET `/images/:id/download`

### 5.1 用途

透過 UUID 下載已處理完成且尚未過期的 WebP 圖片。

### 5.2 Request

**Authentication:** 無  
**Path Parameter:** `id`（UUID）  
**Request Body:** 無

### 5.3 Success Response

**HTTP Status:** `200 OK`  
**Response Body:** WebP binary data

**Response Headers:**

```http
Content-Type: image/webp
Content-Disposition: attachment; filename="<UUID>.webp"
```

### 5.4 Error Response

**Content-Type:** `application/json`

```json
{
  "status": "error",
  "message": "圖片不存在或已過期"
}
```

| 錯誤原因 | HTTP Status | `message` |
|---|---|---|
| UUID 格式錯誤 | `400 Bad Request` | 圖片 ID 格式錯誤 |
| 圖片不存在或已過期 | `404 Not Found` | 圖片不存在或已過期 |
| 路由不存在 | `404 Not Found` | 無此路由 |
| 讀取圖片發生非預期錯誤 | `500 Internal Server Error` | 系統錯誤 |

---

## 6. Storage & File Lifecycle Design

### 6.1 設計決策

| 項目 | 決策 |
|---|---|
| Storage | MVP 使用本機 `outputs/` |
| File ID | UUID |
| Filename | `<UUID>.webp` |
| Retention | 圖片儲存後保留 24 小時 |
| Expiration Basis | 使用檔案 `mtime`（最後修改時間）作為過期判斷依據 |
| Expiration Check | `Date.now() >= stats.mtimeMs + 24 * 60 * 60 * 1000` |
| Expired Response | `404 Not Found` |
| Cleanup | Server 啟動時執行一次清理，運行期間每小時定期掃描並刪除過期檔案 |
| Future | 可改用 AWS S3 |

### 6.2 儲存方式

```text
outputs/
  <UUID>.webp
```

- UUID 同時作為 API 圖片識別碼與檔名。
- MVP 不使用資料庫。
- 不直接使用使用者提供的原始檔名作為儲存檔名。
- 原始上傳圖片不長期保留，僅儲存處理完成的 WebP 圖片。

### 6.3 檔案時效

- 圖片處理完成並儲存後保留 24 小時。
- MVP 使用檔案 `mtime`（最後修改時間）作為判定是否過期的指標。
- 輸出圖片儲存後不再修改，避免 `mtime` 改變導致期限延後。
- 當目前時間大於或等於檔案 `mtime + 24 小時`，即視為過期。
- 過期圖片不得再透過預覽或下載 API 存取。

### 6.4 清除機制

- 伺服器啟動時執行一次過期檔案清理。
- 伺服器運行期間每小時掃描一次 `outputs/`，刪除超過 24 小時的圖片。
- 清理失敗時應記錄錯誤，不應導致伺服器中斷。
- 定期清理不保證圖片恰好在過期當下被刪除。
- 未來如改用 AWS S3，可另行設計物件生命週期清理。

### 6.5 預覽與下載前檢查

1. 驗證 UUID 格式。
2. 根據驗證後的 UUID 組成預期檔案路徑。
3. 檢查檔案是否存在。
4. 根據檔案 `mtime` 判斷是否已達 24 小時。
5. 若圖片不存在或已過期，回傳 `404 Not Found`。
6. 未過期則回傳 WebP binary data。

> **注意：** 過期不代表檔案已立即從磁碟刪除。即使清理排程尚未執行，GET API 也必須拒絕存取過期圖片。