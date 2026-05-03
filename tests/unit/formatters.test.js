// Unit tests for formatters — spec ref: specs/06-business-rules.md — Formatting Rules

// formatAmount
// - formatAmount(1234.5, 'INR') → contains "1,234.50" and "₹"
// - formatAmount(0.5, 'USD') → contains "0.50" and "$"
// - formatAmount(1000000, 'EUR') → contains "1,000,000.00" and "€"

// formatCategoryLabel
// - "FOOD" → "Food"
// - "ENTERTAINMENT" → "Entertainment"
// - "OTHER" → "Other"

// formatDateShort
// - ISO UTC string → "Apr 28, 2026" pattern
// - converts to local time before formatting

// formatDateLong
// - ISO UTC string → includes date and time (e.g., "Apr 28, 2026, 2:32 PM")

// formatMonthLabel
// - "2026-04" → "April 2026"
// - "2026-01" → "January 2026"

// getCurrencySymbol
// - "INR" → "₹"
// - "USD" → "$"
// - "EUR" → "€"
// - "GBP" → "£"
