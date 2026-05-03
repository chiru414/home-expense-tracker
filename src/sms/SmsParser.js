// Spec ref: specs/02-sms-parsing.md
// Pure functions for parsing expense data out of SMS message bodies.
// No side effects — all functions are deterministic and testable without a device.

// TODO: parseSms(body, sender, receivedAt) → SmsParseResult
//   Step 1: isAllowedSender(sender) — if false, return { matched: false }
//   Step 2: tryPatterns(body) — run P1–P5 in order, return first match
//   Step 3: normalizeAmount(rawAmount) — remove commas, parseFloat, round to 2dp
//   Step 4: extractDate(body, receivedAt) — parse date from body or fall back to receivedAt
//   Step 5: extractMerchant(body) — look for merchant patterns
//   Step 6: inferCategory(merchant, body) — keyword matching table
//   Return SmsParseResult (see specs/01-data-models.md)

// TODO: isAllowedSender(sender) → boolean
//   - Match against allowlisted sender patterns from spec

// TODO: tryPatterns(body) → { amount: string|null, category: string|null, merchant: string|null }
//   - Try P1 through P5 in order
//   - Return result of first matching pattern

// TODO: normalizeAmount(rawAmount) → number|null
//   - Remove commas, parseFloat, round to 2dp
//   - Return null if result is NaN, <= 0, or > 999999.99

// TODO: extractDate(body, fallback) → string (ISO 8601)

// TODO: extractMerchant(body) → string|null

// TODO: inferCategory(merchant, body) → string (Category enum value)
//   - Merchant name match takes priority over body match (see specs/06-business-rules.md)
//   - Returns 'OTHER' if no keyword matches
