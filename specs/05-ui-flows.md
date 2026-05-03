# UI Flows Spec

## Screen Inventory

| Screen          | Route Name        | Auth Required | Description                      |
|-----------------|-------------------|---------------|----------------------------------|
| Lock            | Lock              | No            | PIN / biometric gate             |
| PIN Setup       | PinSetup          | No            | First-launch PIN creation        |
| Dashboard       | Dashboard         | Yes           | Monthly summary + quick actions  |
| Expense List    | ExpenseList       | Yes           | Paginated expense history        |
| Add Expense     | AddExpense        | Yes           | Manual expense entry form        |
| Edit Expense    | EditExpense       | Yes           | Edit existing expense            |
| Settings        | Settings          | Yes           | App preferences and sync         |
| Sync Status     | SyncStatus        | Yes           | Sync history and trigger         |

## Navigation Structure
```
Root Navigator (Stack)
├── PinSetup          (shown only on first launch)
├── Lock              (shown on every launch + after background timeout)
└── Main (Bottom Tab Navigator)
    ├── Tab: Dashboard
    ├── Tab: Expenses  →  ExpenseList  →  EditExpense
    │                                 →  AddExpense
    └── Tab: Settings  →  SyncStatus
```

---

## Flow: First Launch (PIN Setup)
1. App detects `auth_setup_complete` not set
2. Navigate to PinSetup screen
3. User enters PIN (4–6 digits) — masked input
4. User re-enters PIN for confirmation
5. If PINs don't match: show inline error "PINs do not match", clear both fields
6. If PINs match: hash and store, set `auth_setup_complete = true`
7. Offer biometric: "Would you like to enable fingerprint/face unlock?"
   - Yes → set `biometric_enabled = true`
   - No / Skip → proceed
8. Navigate to Dashboard

---

## Flow: Lock Screen
1. Show on every app launch and after background timeout (see specs/03-auth.md)
2. If biometric enabled and available → auto-prompt biometric on screen appear
3. Show PIN input pad (numeric, 4–6 digits, masked)
4. On correct PIN → navigate to Dashboard (or previously active tab)
5. On incorrect PIN (attempt 1–4) → shake animation, show "Incorrect PIN (X attempts left)"
6. On incorrect PIN (attempt 5) → disable input for 30 seconds, show countdown
7. No back navigation from Lock Screen — hardware back press is no-op

---

## Flow: Dashboard
**On load:**
- Query SQLite for current month's expenses
- Display: total spent this month, top 3 categories, count of expenses

**Components:**
- Monthly total card (large, prominent)
- Category breakdown bar (top 3 + "others")
- Recent expenses list (last 5 items, tap → EditExpense)
- "Add Expense" FAB (floating action button, bottom-right)
- Sync status badge (top-right, shows last sync time or "!")

**Empty state (no expenses this month):**
"No expenses yet this month. Tap + to add one, or expenses will appear automatically when bank SMS arrives."

---

## Flow: Expense List
**On load:**
- Query all expenses, paginated (20 per page), sorted by date DESC

**Controls:**
- Search bar (filters by merchant or description, client-side)
- Month filter picker
- Category filter chip row (scrollable horizontal)
- Filters stack: applying multiple filters ANDs them

**List item:** Date | Merchant | Category badge | Amount

**Swipe actions on each item:**
- Swipe left → Delete (with confirmation dialog)
- Swipe right → Edit → navigate to EditExpense

**Empty state:** "No expenses match your filters."

**Pagination:** "Load more" button at bottom (not infinite scroll)

---

## Flow: Add Expense
**Fields:**
| Field       | Input Type              | Default             |
|-------------|-------------------------|---------------------|
| Amount      | Numeric keyboard        | (empty)             |
| Currency    | Dropdown                | INR                 |
| Category    | Chip selector (grid)    | OTHER               |
| Merchant    | Text input              | (empty)             |
| Date        | Date + time picker      | Now                 |
| Description | Text area               | (empty)             |

**On submit:**
- Validate all required fields (amount, currency, category, date)
- Insert into SQLite with `source = "MANUAL"`
- Navigate back to Expense List with "Expense added" snackbar

**Validation errors:** shown inline under each field

---

## Flow: Edit Expense
- Same form as Add Expense, pre-filled with existing data
- On submit → `UPDATE expenses SET ... WHERE id = ?`
- Cannot change `source`, `raw_sms`, or `sms_sender`
- On save → "Expense updated" snackbar

---

## Flow: Settings
| Setting                  | Type     | Spec Ref            |
|--------------------------|----------|---------------------|
| Change PIN               | Action   | specs/03-auth.md    |
| Enable/disable biometric | Toggle   | specs/03-auth.md    |
| Background lock timeout  | Not in v1|                     |
| Google Account           | Action   | specs/04-google-drive-sync.md |
| Sync to Drive            | Action   | specs/04-google-drive-sync.md |
| Sync history             | Link     | → SyncStatus screen |
| App version              | Display  |                     |
| Clear all data           | Danger action | Confirmation dialog required |

**Clear all data:** shows confirmation: "This will delete all expenses and settings.
This cannot be undone." Requires PIN re-entry before proceeding.

---

## Global UI States
| State          | Behavior                                            |
|----------------|-----------------------------------------------------|
| SMS auto-import| Show brief snackbar: "Expense added: ₹X from [SMS sender]" |
| No SMS permission | Persistent banner on Dashboard with "Grant access" CTA |
| Drive sync running | Full-screen overlay with progress, cannot be dismissed |
| Network error  | Inline error message on sync screen, no crash       |
| SQLite error   | Show "Something went wrong. Restart the app." — log error |

## Typography & Theme
- Theme: System default (light/dark follows device setting) — no manual toggle in v1
- Amounts: always displayed in bold with currency symbol prefix (₹1,234.50)
- Dates: displayed as "Apr 28, 2026" (not ISO) in lists; full datetime in detail view
