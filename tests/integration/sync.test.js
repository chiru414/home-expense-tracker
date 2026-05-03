// Integration tests for GoogleDriveService sync flow — spec ref: specs/04-google-drive-sync.md
// Drive API calls are mocked. Tests verify orchestration logic only.

// sync() — happy path
// - queries all expenses from DB
// - generates CSV (BOM + correct columns)
// - uploads to Drive with correct folder and filename pattern
// - updates synced_at on all expense rows after success
// - inserts SyncRecord with status = 'SUCCESS' and drive_file_id

// sync() — zero expenses
// - does NOT call Drive API
// - returns message "No expenses to sync"
// - does NOT insert a SyncRecord

// sync() — Drive upload fails (network error)
// - does NOT update synced_at on any expense
// - inserts SyncRecord with status = 'FAILED' and error message

// sync() — Drive upload times out (>30s)
// - throws SYNC_TIMEOUT error
// - inserts SyncRecord with status = 'FAILED'

// ensureDriveFolder
// - returns cached folder ID from AsyncStorage if valid
// - creates new folder if AsyncStorage key is missing
// - creates new folder if cached folder ID returns 404 from Drive

// concurrent sync prevention
// - calling sync() while another sync is in progress → returns 'Sync in progress' immediately
