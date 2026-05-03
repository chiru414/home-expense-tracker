// Spec ref: specs/01-data-models.md, specs/06-business-rules.md
// All SQLite read/write operations for expenses and sync records.

// TODO: insert(expenseData) → Promise<number> (returns new id)
//   - Validate source: must be SMS or MANUAL
//   - Set created_at and updated_at to current ISO timestamp
//   - Round amount to 2 decimal places before insert

// TODO: update(id, fields) → Promise<void>
//   - Only update provided fields
//   - Always update updated_at
//   - Cannot update: id, source, raw_sms, sms_sender, created_at

// TODO: remove(id) → Promise<void>
//   - Hard delete

// TODO: findById(id) → Promise<Expense|null>

// TODO: findAll({ month, category, page, pageSize }) → Promise<{ data, total }>
//   - month filter: YYYY-MM, matches date LIKE 'YYYY-MM-%'
//   - category filter: exact match (uppercase)
//   - Default sort: date DESC, created_at DESC
//   - page is 1-indexed; pageSize default 20, max 100

// TODO: findForSync() → Promise<Expense[]>
//   - SELECT * FROM expenses ORDER BY date ASC

// TODO: markSynced(ids, syncedAt) → Promise<void>
//   - UPDATE expenses SET synced_at = ? WHERE id IN (...)

// TODO: checkDuplicate({ amount, date, sms_sender }) → Promise<boolean>
//   - See duplicate detection rules in specs/02-sms-parsing.md

// TODO: getSummary(month) → Promise<{ total, byCategory, count }>

// TODO: insertSyncRecord(record) → Promise<number>
// TODO: updateSyncRecord(id, fields) → Promise<void>
// TODO: findSyncHistory(limit) → Promise<SyncRecord[]>

// TODO: clearAll() → Promise<void>
//   - DELETE FROM expenses; DELETE FROM sync_records;
