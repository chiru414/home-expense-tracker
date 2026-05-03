# Business Rules Spec

## Expense Validation Rules

### Amount
- Must be a number (not NaN, not Infinity)
- Must be > 0
- Must be <= 999999.99
- Stored with exactly 2 decimal places (Math.round(amount * 100) / 100)
- Displayed with currency symbol and thousand separators: ₹1,234.50

### Currency
- Must be a 3-character uppercase ISO 4217 code
- Allowed values (v1): INR, USD, EUR, GBP, AED, SGD, AUD, CAD
- Normalized to uppercase before storage

### Category
- Must be one of the defined enum values (see specs/01-data-models.md)
- Normalized to uppercase before storage
- Cannot be null — defaults to OTHER if not determinable

### Merchant
- Optional
- If provided: trimmed of whitespace, max 100 characters
- Empty string treated as null before storage

### Description
- Optional
- If provided: trimmed of whitespace, max 255 characters
- Empty string treated as null before storage

### Date
- Must be a valid date
- Cannot be more than 1 year in the past (guard against bad SMS parsing)
- Cannot be in the future (can be at most "now" — validated at insert time)
- Stored as ISO 8601 UTC; displayed in device local time

### Source
- Must be "SMS" or "MANUAL"
- "SMS": raw_sms and sms_sender must also be set
- "MANUAL": raw_sms and sms_sender must be null

## Data Integrity Rules
- id is auto-incremented — never manually assigned
- created_at is set once at insert — never updated
- updated_at is updated on every write operation
- Deleting an expense is permanent — no soft delete, no undo after confirmation

## SMS Auto-Import Rules
- Duplicate check is performed before every insert (see specs/02-sms-parsing.md)
- If a parsed amount is 0 or negative after normalization → discard
- If parsed date is more than 1 year in the past → use current timestamp instead
- If the same SMS is received twice (rare edge case on some Android versions) →
  duplicate check prevents double entry

## Sync Rules
- A sync is only allowed if there is at least 1 expense in the database
- Only one sync can run at a time (lock with a flag; show "Sync in progress" if tapped again)
- synced_at is updated per-expense row only on successful sync completion
- A failed sync leaves all synced_at values unchanged
- Drive folder `SmartExpense` is created once; folder ID is cached — if the cached ID
  becomes invalid (e.g., folder deleted by user), create a new folder and update the cache

## Authentication Rules
- App is fully locked until auth succeeds — no data visible on lock screen
- PIN attempt limit: 5 before 30-second lockout
- Lockout is per-session (not persistent across restarts — acceptable for v1)
- Biometric failure (not cancellation) increments the PIN attempt counter by 0
  (biometric and PIN are independent attempt counts)

## Category Auto-Assign Priority
When both SMS keyword matching AND merchant name matching produce a category:
- Merchant name match takes priority over general SMS body match
- If conflict: use merchant match

## Pagination
- Default page size: 20 records
- Maximum page size: 100 records (enforced in repository layer)
- Page number is 1-indexed
- Requesting a page beyond the last page returns an empty array (not an error)

## Formatting Rules
- All monetary amounts in the UI: displayed with currency symbol, 2 decimal places,
  thousand separators using the device locale
- Dates in lists: "MMM DD, YYYY" (e.g., "Apr 28, 2026")
- Dates in detail / edit views: full datetime in device local time
- Category labels: Title Case for display ("Food", not "FOOD")

## Deletion Rules
- Deleting an expense requires a confirmation dialog: "Delete this expense? This cannot be undone."
- After confirmation, the record is hard-deleted immediately
- If an expense is deleted after a sync, it will be absent from future CSV exports
  (past CSV files on Drive are not modified)

## Clear All Data
- Requires PIN re-entry as confirmation (not just a dialog tap)
- Deletes all rows from `expenses` and `sync_records`
- Clears AsyncStorage keys: `sms_backfill_completed`, `drive_folder_id`, `biometric_enabled`
- Does NOT clear `app_pin_hash` from expo-secure-store (PIN is retained — user stays authenticated)
- Does NOT revoke Google OAuth tokens (user stays connected to Drive)
