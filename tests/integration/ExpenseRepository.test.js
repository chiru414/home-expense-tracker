// Integration tests for ExpenseRepository — spec ref: specs/01-data-models.md, specs/06-business-rules.md
// Uses an in-memory SQLite database (expo-sqlite test setup).

// insert
// - inserts a valid expense and returns a numeric id
// - auto-sets created_at and updated_at (ISO 8601)
// - rounds amount to 2 decimal places
// - rejects source not in ['SMS','MANUAL']
// - 'SMS' source without raw_sms: still inserts (raw_sms optional)

// update
// - updates only provided fields
// - updates updated_at, does not change created_at
// - cannot change id, source, raw_sms, sms_sender via update()
// - update on non-existent id → no-op (no error)

// remove
// - deletes the record permanently
// - findById after remove → returns null

// findAll (filtering)
// - month filter: returns only expenses whose date matches YYYY-MM
// - category filter: case-insensitive, returns matching expenses
// - pagination: page 1 returns first 20, page 2 returns next 20
// - requesting page beyond last → returns empty array (not error)
// - default sort: date DESC

// checkDuplicate
// - returns true when amount, date (±60s), and sms_sender all match
// - returns false when amount differs
// - returns false when date outside ±60s window

// getSummary
// - correct total for given month
// - byCategory only includes categories with expenses
// - empty month → total 0.00, byCategory {}

// clearAll
// - all rows deleted from both expenses and sync_records tables
