# Data Models Spec

## Expense

Primary record stored in SQLite.

| Field          | Type     | Required | Constraints                                        |
|----------------|----------|----------|----------------------------------------------------|
| id             | INTEGER  | yes      | Primary key, auto-increment                        |
| amount         | REAL     | yes      | Positive, > 0, max 999999.99                       |
| currency       | TEXT     | yes      | ISO 4217, 3-char uppercase, default "INR"          |
| merchant       | TEXT     | no       | Extracted or user-entered, max 100 chars           |
| category       | TEXT     | yes      | Must be one of the Category enum values            |
| description    | TEXT     | no       | User note, max 255 chars                           |
| date           | TEXT     | yes      | ISO 8601: YYYY-MM-DDTHH:MM:SSZ                     |
| source         | TEXT     | yes      | "SMS" or "MANUAL"                                  |
| raw_sms        | TEXT     | no       | Original SMS body (only set when source = "SMS")   |
| sms_sender     | TEXT     | no       | SMS sender ID (only set when source = "SMS")       |
| synced_at      | TEXT     | no       | ISO 8601 timestamp of last successful Drive sync   |
| created_at     | TEXT     | yes      | ISO 8601, auto-set on insert                       |
| updated_at     | TEXT     | yes      | ISO 8601, auto-updated on every change             |

## Category (Enum)

| Value           | Description              |
|-----------------|--------------------------|
| FOOD            | Restaurants, groceries   |
| TRANSPORT       | Fuel, cab, metro, bus    |
| SHOPPING        | Retail, e-commerce       |
| HEALTH          | Pharmacy, hospitals      |
| ENTERTAINMENT   | Movies, subscriptions    |
| UTILITIES       | Bills, recharges         |
| EDUCATION       | Courses, books           |
| TRANSFER        | UPI transfers, NEFT      |
| OTHER           | Uncategorized             |

Default category when auto-parsing cannot determine one: `OTHER`.

## SmsParseResult (in-memory only, not persisted)

Intermediate object produced by the SMS parser before an Expense is created.

| Field      | Type    | Description                                      |
|------------|---------|--------------------------------------------------|
| matched    | boolean | true if the SMS matched a known expense pattern  |
| amount     | number  | Parsed amount (null if not matched)              |
| currency   | string  | Parsed currency (null if not matched)            |
| merchant   | string  | Parsed merchant name (null if not found)         |
| date       | string  | Parsed date (falls back to SMS received time)    |
| raw_sms    | string  | Original SMS body                                |
| sender     | string  | SMS sender ID                                    |

## SyncRecord (persisted in SQLite)

Tracks each Drive sync attempt.

| Field        | Type    | Required | Constraints                                   |
|--------------|---------|----------|-----------------------------------------------|
| id           | INTEGER | yes      | Primary key, auto-increment                   |
| triggered_at | TEXT    | yes      | ISO 8601 timestamp when sync was initiated    |
| completed_at | TEXT    | no       | ISO 8601 timestamp when sync finished         |
| status       | TEXT    | yes      | "PENDING", "SUCCESS", "FAILED"                |
| record_count | INTEGER | no       | Number of expenses included in the sync       |
| drive_file_id| TEXT    | no       | Google Drive file ID of the uploaded CSV      |
| error        | TEXT    | no       | Error message if status = "FAILED"            |

## SQLite Schema Notes
- All timestamps stored as ISO 8601 TEXT — SQLite has no native datetime type.
- Amount stored as REAL — JavaScript must round to 2 decimal places before insert.
- All table names use snake_case: `expenses`, `sync_records`.
- Foreign keys are enabled via `PRAGMA foreign_keys = ON` at connection time.
- Indexes: `expenses.date` (for date-range queries), `expenses.category`, `expenses.synced_at`.
