// Spec ref: specs/06-business-rules.md — Formatting Rules
// Pure formatting utilities. No side effects.

// TODO: formatAmount(amount, currency) → string
//   - Display: currency symbol + thousand-separated amount with 2dp
//   - Example: formatAmount(1234.5, 'INR') → "₹1,234.50"
//   - Use Intl.NumberFormat with device locale

// TODO: formatDateShort(isoString) → string
//   - "Apr 28, 2026" — used in list views
//   - Convert UTC ISO to device local time first

// TODO: formatDateLong(isoString) → string
//   - "Apr 28, 2026, 2:32 PM" — used in detail views

// TODO: formatCategoryLabel(category) → string
//   - Title case: "FOOD" → "Food", "ENTERTAINMENT" → "Entertainment"

// TODO: getCurrencySymbol(currency) → string
//   - "INR" → "₹", "USD" → "$", "EUR" → "€", etc.

// TODO: formatMonthLabel(yyyyMm) → string
//   - "2026-04" → "April 2026"
