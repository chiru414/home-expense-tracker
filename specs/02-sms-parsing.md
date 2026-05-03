# SMS Parsing Spec

## Overview
The app listens for incoming SMS messages on Android and attempts to identify expense-related
messages from banks and payment apps. Only messages that match a known pattern are auto-imported.

## Permissions Required
- `READ_SMS` — to read SMS inbox on app first launch (backfill)
- `RECEIVE_SMS` — to listen for incoming SMS in the background

Both must be granted by the user. If denied, SMS auto-parsing is disabled but manual entry still works.

## Detection Strategy

### Step 1 — Sender Allowlist
Only process SMS from senders that match a known bank or payment provider prefix.
Unknown senders are ignored entirely.

Example allowlisted sender patterns (case-insensitive):
- Bank senders: `HDFCBK`, `ICICIB`, `SBIINB`, `AXISBK`, `KOTAKB`, `YESBK`, `PAYTM`, `INDBNK`
- UPI senders: `GPAY`, `PHONEPE`, `PAYTM`, `AMAZONPAY`, `BHIMUPI`
- Pattern match: any sender matching `/^[A-Z]{2}-[A-Z0-9]{4,6}$/` (standard DLT format)

If no allowlist match → discard silently.

### Step 2 — Expense Pattern Matching
Apply regex patterns to extract expense fields. Try each pattern in order; use first match.

#### Pattern Set

**P1 — Debit / spent**
```
/(?:debited|spent|paid|deducted)[^\d]*(?:INR|Rs\.?|₹)\s*([\d,]+\.?\d{0,2})/i
```
Extracts: amount

**P2 — Amount with currency prefix**
```
/(?:INR|Rs\.?|₹)\s*([\d,]+\.?\d{0,2})\s*(?:debited|spent|paid|deducted|used)/i
```
Extracts: amount

**P3 — UPI transfer**
```
/(?:INR|Rs\.?|₹)\s*([\d,]+\.?\d{0,2})\s*(?:transferred|sent|transfer to)/i
```
Extracts: amount, sets category = TRANSFER

**P4 — Credit card purchase**
```
/(?:INR|Rs\.?|₹)\s*([\d,]+\.?\d{0,2})\s*(?:at|on|for)\s+([A-Za-z0-9\s]{2,40})/i
```
Extracts: amount, merchant

**P5 — ATM withdrawal**
```
/ATM.*?(?:INR|Rs\.?|₹)\s*([\d,]+\.?\d{0,2})/i
```
Extracts: amount, sets category = OTHER, merchant = "ATM Withdrawal"

If no pattern matches → `matched = false`, SMS is discarded silently.

### Step 3 — Amount Normalization
- Remove commas: `"1,234.50"` → `1234.50`
- Parse as float
- Round to 2 decimal places
- Reject if ≤ 0 or > 999999.99

### Step 4 — Date Extraction
- Attempt to extract date from SMS body using:
  ```
  /\b(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})\b/
  /\b(\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+\d{2,4})\b/i
  ```
- If no date found in body → use SMS received timestamp
- Convert to ISO 8601 UTC

### Step 5 — Merchant Extraction
- From P4: captured group 2, trimmed, title-cased
- From UPI: look for `to [Name]` or `@[upihandle]`
  ```
  /(?:to|transfer to)\s+([A-Za-z0-9\s@._]{2,50})/i
  ```
- If no merchant found → leave null

### Step 6 — Category Inference
Apply keyword matching on merchant and SMS body (case-insensitive):

| Keywords                                         | Category      |
|--------------------------------------------------|---------------|
| swiggy, zomato, uber eats, food, restaurant, cafe| FOOD          |
| uber, ola, rapido, metro, petrol, fuel, irctc    | TRANSPORT     |
| amazon, flipkart, myntra, nykaa, shopping, mall  | SHOPPING      |
| pharma, hospital, clinic, apollo, medplus, health| HEALTH        |
| netflix, hotstar, spotify, prime, movie, cinema  | ENTERTAINMENT |
| electricity, water, gas, bill, recharge, broadband| UTILITIES    |
| udemy, coursera, book, school, college, fees     | EDUCATION     |
| UPI, transfer, NEFT, IMPS, RTGS, sent to         | TRANSFER      |

If no keyword matches → `OTHER`

## Duplicate Detection
Before saving a parsed expense:
- Query SQLite for any expense where:
  - `source = "SMS"` AND
  - `ABS(amount - newAmount) < 0.01` AND
  - `date` within ±60 seconds of new date AND
  - `sms_sender = newSender`
- If match found → discard (do not create duplicate)

## Backfill on First Launch
On first launch (after permissions granted):
1. Read last 90 days of SMS inbox
2. Process each message through the same pipeline
3. Show progress indicator with count of imported expenses
4. Backfill runs once — flag in AsyncStorage: `sms_backfill_completed = true`

## Error Handling
- Any parse error on a single SMS must be caught and logged — must not crash the listener
- Failed parses are silently discarded (no user notification)
- Permission denial → show one-time banner: "SMS permission not granted. Auto-import disabled."
