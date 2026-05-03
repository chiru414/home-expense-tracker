// Unit tests for SmsParser — spec ref: specs/02-sms-parsing.md
// These are pure function tests — no device, no DB needed.

// isAllowedSender
// - returns true for "HDFCBK", "JD-ICICIB", "AM-PAYTM"
// - returns true for DLT format /^[A-Z]{2}-[A-Z0-9]{4,6}$/
// - returns false for unknown sender "FRIEND"
// - is case-insensitive

// normalizeAmount
// - "1,234.50" → 1234.50
// - "500" → 500.00
// - "0" → null (not positive)
// - "-100" → null
// - "9999999.99" → null (exceeds max)
// - "49.999" → 50.00 (rounds to 2dp)

// tryPatterns (P1–P5)
// - P1: "Your account debited INR 1,250.00 on 28-Apr-26" → { amount: "1,250.00" }
// - P2: "Rs. 500 debited from account" → { amount: "500" }
// - P3: "INR 200 transferred to Rahul" → { amount: "200", category: "TRANSFER" }
// - P4: "Rs.350 at Swiggy" → { amount: "350", merchant: "Swiggy" }
// - P5: "ATM withdrawal Rs. 2000" → { amount: "2000", merchant: "ATM Withdrawal" }
// - unrelated SMS → no match

// extractDate
// - "28/04/2026" in body → ISO date "2026-04-28T..."
// - "28 Apr 2026" in body → ISO date
// - no date in body → uses fallback timestamp

// inferCategory
// - merchant "Swiggy" → "FOOD"
// - body "Uber ride" → "TRANSPORT"
// - merchant "Netflix" → "ENTERTAINMENT"
// - merchant "HDFC to Rahul" with UPI → "TRANSFER"
// - nothing matches → "OTHER"
// - merchant match beats body match (per specs/06-business-rules.md)

// parseSms (integration of all steps)
// - unknown sender → { matched: false }
// - known sender + no pattern match → { matched: false }
// - known sender + match → { matched: true, amount, currency, merchant, date, category }
