// Spec ref: specs/04-google-drive-sync.md
// Pure functions for converting expense records to CSV format.
// No I/O — accepts an array, returns a string. Fully testable.

// TODO: exportToCsv(expenses) → string
//   - Output UTF-8 with BOM (﻿ prefix)
//   - First row: exact header from spec
//     "ID,Date,Amount,Currency,Merchant,Category,Description,Source,Created At"
//   - One row per expense using formatRow()
//   - Returns the complete CSV string

// TODO: formatRow(expense) → string
//   - date: convert ISO UTC to local time "YYYY-MM-DD HH:MM:SS"
//   - amount: toFixed(2)
//   - created_at: convert ISO UTC to local time "YYYY-MM-DD HH:MM:SS"
//   - Apply quoting rules: quote any field containing comma, double-quote, or newline
//   - Escape double-quotes inside quoted fields as ""
//   - Null/empty fields → empty string (no quotes)

// TODO: quoteField(value) → string
//   - If value contains comma, double-quote, or newline → wrap in double-quotes
//   - Escape internal double-quotes as ""
//   - Otherwise return value as-is

// TODO: generateFilename() → string
//   - Format: "expenses_YYYY-MM-DD_HH-MM-SS.csv" using local device time
