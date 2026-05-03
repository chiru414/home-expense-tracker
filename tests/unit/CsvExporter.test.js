// Unit tests for CsvExporter — spec ref: specs/04-google-drive-sync.md
// Pure function tests — no I/O required.

// exportToCsv
// - starts with UTF-8 BOM character (﻿)
// - first line matches exact header: "ID,Date,Amount,Currency,Merchant,Category,Description,Source,Created At"
// - one data row per expense
// - empty array → returns header only (no data rows, still has BOM)

// formatRow
// - amount formatted as "1250.00" (toFixed 2)
// - null merchant → empty string (no quotes)
// - null description → empty string (no quotes)
// - date converted from ISO UTC to local time "YYYY-MM-DD HH:MM:SS"

// quoteField
// - "hello" → "hello" (no quoting)
// - 'hello, world' → '"hello, world"' (comma triggers quoting)
// - 'say "hi"' → '"say ""hi"""' (double-quote escaped as "")
// - "line\nbreak" → '"line\nbreak"' (newline triggers quoting)
// - "" → "" (empty string, no quotes)
// - null → "" (null becomes empty, no quotes)

// generateFilename
// - returns string matching /^expenses_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}\.csv$/
