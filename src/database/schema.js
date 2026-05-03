// Spec ref: specs/01-data-models.md
// Manages SQLite database initialization and schema migrations.

// TODO: Implement openDatabase() using expo-sqlite
// TODO: Run PRAGMA foreign_keys = ON on every connection
// TODO: Create tables on first open:
//
//   CREATE TABLE IF NOT EXISTS expenses (
//     id          INTEGER PRIMARY KEY AUTOINCREMENT,
//     amount      REAL    NOT NULL,
//     currency    TEXT    NOT NULL DEFAULT 'INR',
//     merchant    TEXT,
//     category    TEXT    NOT NULL DEFAULT 'OTHER',
//     description TEXT,
//     date        TEXT    NOT NULL,
//     source      TEXT    NOT NULL CHECK(source IN ('SMS','MANUAL')),
//     raw_sms     TEXT,
//     sms_sender  TEXT,
//     synced_at   TEXT,
//     created_at  TEXT    NOT NULL,
//     updated_at  TEXT    NOT NULL
//   );
//
//   CREATE TABLE IF NOT EXISTS sync_records (
//     id            INTEGER PRIMARY KEY AUTOINCREMENT,
//     triggered_at  TEXT NOT NULL,
//     completed_at  TEXT,
//     status        TEXT NOT NULL CHECK(status IN ('PENDING','SUCCESS','FAILED')),
//     record_count  INTEGER,
//     drive_file_id TEXT,
//     error         TEXT
//   );
//
//   CREATE INDEX IF NOT EXISTS idx_expenses_date     ON expenses(date);
//   CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category);
//   CREATE INDEX IF NOT EXISTS idx_expenses_synced   ON expenses(synced_at);

export const DB_NAME = 'smartexpense.db';
