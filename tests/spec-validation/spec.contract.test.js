// Spec contract tests — spec ref: all specs
// These tests are the definitive acceptance criteria.
// If these pass, the implementation conforms to the spec.

// DATA MODEL CONTRACTS (specs/01-data-models.md)
// - Expense row always has: id, amount, currency, merchant, category, date,
//   source, created_at, updated_at
// - SyncRecord row always has: id, triggered_at, status
// - category is always one of the 9 defined enum values
// - source is always 'SMS' or 'MANUAL'
// - SMS expense always has raw_sms and sms_sender set
// - MANUAL expense always has raw_sms = null and sms_sender = null

// SMS PARSING CONTRACTS (specs/02-sms-parsing.md)
// - parseSms never throws — always returns a SmsParseResult
// - matched = false for all non-allowlisted senders
// - amount is always positive when matched = true
// - amount never exceeds 999999.99
// - date is always a valid ISO 8601 string when matched = true
// - category is always a valid enum value when matched = true

// AUTH CONTRACTS (specs/03-auth.md)
// - PIN hash is never the plaintext PIN (bcrypt hash starts with "$2b$")
// - verifyPin never throws on wrong input
// - PIN stored in expo-secure-store, not AsyncStorage or SQLite

// CSV CONTRACTS (specs/04-google-drive-sync.md)
// - CSV starts with UTF-8 BOM
// - Header row is exactly: "ID,Date,Amount,Currency,Merchant,Category,Description,Source,Created At"
// - All amounts formatted with exactly 2 decimal places
// - Fields with commas are quoted
// - No extra columns beyond the 9 specified

// BUSINESS RULE CONTRACTS (specs/06-business-rules.md)
// - No expense with amount <= 0 exists in DB
// - No expense with date more than 1 year in the past (guard for bad parse)
// - No duplicate SMS expenses (same sender + amount + date ±60s)
// - category is never null or empty string
// - source is never null or empty string
