# Google Drive Sync Spec

## Overview
On user request, the app exports all local expenses to a CSV file and uploads it to the
authenticated user's Google Drive. Each sync creates a new timestamped file — no merging
or diffing with previous syncs.

## Authentication
- Library: `@react-native-google-signin/google-signin`
- OAuth scope required: `https://www.googleapis.com/auth/drive.file`
  (only allows access to files created by the app — minimum required scope)
- Sign-in is triggered the first time the user taps "Sync to Drive"
- OAuth tokens are stored by the library automatically (refresh handled transparently)
- User can revoke access from Settings → Disconnect Google Account

## Sync Trigger
- Manual only — user presses "Sync to Drive" button in the app
- No background / scheduled sync in v1
- Button shows current sync status: last synced time, or "Never synced"

## Sync Process (Step by Step)
1. Check Google sign-in status — if not signed in, trigger OAuth flow
2. Retrieve OAuth access token (refresh if expired)
3. Query all expenses from SQLite: `SELECT * FROM expenses ORDER BY date ASC`
4. Convert expense rows to CSV (see CSV Format section)
5. Generate filename: `expenses_YYYY-MM-DD_HH-MM-SS.csv` (local device time)
6. Upload CSV to Drive using multipart upload:
   - Endpoint: `POST https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart`
   - Content-Type: `multipart/related`
   - Folder: App creates a folder named `SmartExpense` on first sync; subsequent syncs
     upload into the same folder (folder ID cached in AsyncStorage: `drive_folder_id`)
7. On success:
   - Update `synced_at` on all exported expense rows to current timestamp
   - Insert a SyncRecord with `status = "SUCCESS"` and `drive_file_id`
   - Show: "Synced X expenses to Google Drive"
8. On failure:
   - Insert a SyncRecord with `status = "FAILED"` and error message
   - Do NOT update `synced_at` on expenses
   - Show: "Sync failed. Check your connection and try again."

## CSV Format

### File Encoding
UTF-8 with BOM (for Excel compatibility)

### Column Order
```
id, date, amount, currency, merchant, category, description, source, created_at
```

### Header Row (exact)
```
ID,Date,Amount,Currency,Merchant,Category,Description,Source,Created At
```

### Field Formatting Rules
| Field       | Format                                         |
|-------------|------------------------------------------------|
| id          | Integer as string                              |
| date        | YYYY-MM-DD HH:MM:SS (local time, no timezone) |
| amount      | Fixed 2 decimal places: "49.99"               |
| currency    | Uppercase 3-char: "INR"                       |
| merchant    | Raw string, quoted if it contains a comma      |
| category    | Uppercase enum value: "FOOD"                  |
| description | Raw string, quoted if it contains a comma      |
| source      | "SMS" or "MANUAL"                             |
| created_at  | YYYY-MM-DD HH:MM:SS (local time)              |

### Quoting Rules
- Fields containing commas, double-quotes, or newlines MUST be wrapped in double-quotes
- Double-quote characters within a quoted field are escaped as `""`
- Fields that are null/empty: output as empty string (no quotes)

### Example Row
```
42,2026-04-28 14:32:00,1250.00,INR,Swiggy,FOOD,Lunch order,SMS,2026-04-28 14:32:05
```

## Sync State (UI)
| State          | Display                                     |
|----------------|---------------------------------------------|
| Never synced   | "Never synced"                              |
| Syncing        | Spinner + "Syncing..."                      |
| Success        | "Last synced: Apr 28 2026, 2:32 PM"         |
| Failed         | "Sync failed — tap to retry"                |
| Not signed in  | "Sign in with Google to enable sync"        |

## Rate Limits & Quotas
- Google Drive API free quota: 10,000 requests/day per project
- Each sync = 2 API calls (create folder if needed + upload)
- No throttling needed for v1 given expected usage

## Error Scenarios
| Scenario                  | Behavior                                      |
|---------------------------|-----------------------------------------------|
| No internet               | Fail fast with "No internet connection"        |
| OAuth token expired       | Library auto-refreshes; retry transparently    |
| OAuth revoked by user     | Prompt re-sign-in                              |
| Drive quota exceeded      | Show "Google Drive storage is full"            |
| Upload timeout (>30s)     | Cancel and show "Sync timed out. Try again."   |
| Zero expenses in DB       | Show "No expenses to sync" — do not upload     |
