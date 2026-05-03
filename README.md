# SmartExpense

An Android app that automatically tracks your expenses by silently parsing incoming bank SMS messages, stores everything locally on-device, and lets you sync to Google Drive as a CSV whenever you want.

No manual entry required — your bank sends you an SMS, the app captures it.

---

## Features

- **Auto SMS Parsing** — listens for incoming bank and UPI messages in the background; extracts amount, merchant, category, and date automatically
- **Smart Categorisation** — assigns FOOD, TRANSPORT, SHOPPING, HEALTH, and 5 other categories based on merchant name and SMS keywords
- **Local-first Storage** — all data lives in SQLite on your device; no server, no cloud account required to use the app
- **Secure Auth** — PIN lock with optional fingerprint / face unlock; app locks automatically after 60 seconds in the background
- **Google Drive Sync** — one-tap export of all expenses to a timestamped CSV in your Google Drive
- **Manual Entry** — add or correct any expense by hand
- **Monthly Dashboard** — total spent, top category breakdown, and recent expenses at a glance
- **SMS Backfill** — on first launch, imports up to 90 days of past bank SMS automatically

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | React Native (Expo bare workflow) | Cross-compilation to Android; bare workflow required for native SMS modules |
| Local Database | expo-sqlite (SQLite) | Lightweight, zero-config, ships with the app, no network needed |
| Authentication | expo-local-authentication + expo-secure-store | Biometric + PIN, PIN hash stored in Android Keystore (hardware-backed) |
| SMS Listening | react-native-android-sms-listener | Background SMS receive on Android |
| Google Sign-In | @react-native-google-signin/google-signin | OAuth 2.0 with automatic token refresh |
| Google Drive | Google Drive REST API v3 | `drive.file` scope only — minimal permissions |
| Navigation | @react-navigation/native (Stack + Bottom Tabs) | Standard React Native navigation |
| State Management | React Context + useReducer | No external store; app state is simple enough |
| Testing | Jest + @testing-library/react-native | Unit, integration, and spec contract tests |
| Build & Deploy | EAS Build (Expo Application Services) | Managed Android builds without local Android Studio |

---

## Project Structure

```
expense_tracker_app/
│
├── specs/                     ← Spec Driven Development — read before coding
│   ├── 00-overview.md         Product goals, tech stack, out of scope
│   ├── 01-data-models.md      SQLite schema, field types, enums
│   ├── 02-sms-parsing.md      Detection logic, regex patterns, duplicate rules
│   ├── 03-auth.md             PIN/biometric rules, lock timer
│   ├── 04-google-drive-sync.md  Sync process, CSV format, error handling
│   ├── 05-ui-flows.md         Screens, navigation, UI states
│   └── 06-business-rules.md   Validation, edge cases, formatting
│
├── src/
│   ├── auth/
│   │   ├── AuthContext.js     App-wide auth state, background lock timer
│   │   └── AuthService.js     PIN hashing, biometric, secure storage
│   ├── database/
│   │   ├── schema.js          SQLite table definitions and indexes
│   │   └── ExpenseRepository.js  All DB read/write operations
│   ├── sms/
│   │   ├── SmsParser.js       Pure SMS → expense data extraction (no side effects)
│   │   └── SmsListener.js     Android SMS listener + first-launch backfill
│   ├── sync/
│   │   ├── CsvExporter.js     Expense records → CSV string (pure, testable)
│   │   └── GoogleDriveService.js  Google Sign-In + Drive upload orchestration
│   ├── screens/
│   │   ├── LockScreen.js
│   │   ├── PinSetupScreen.js
│   │   ├── DashboardScreen.js
│   │   ├── ExpenseListScreen.js
│   │   ├── AddExpenseScreen.js
│   │   ├── EditExpenseScreen.js
│   │   ├── SettingsScreen.js
│   │   └── SyncStatusScreen.js
│   ├── components/
│   │   ├── ExpenseCard.js
│   │   ├── SummaryWidget.js
│   │   └── SyncStatus.js
│   ├── navigation/
│   │   └── AppNavigator.js    Root stack + bottom tab navigator
│   └── utils/
│       ├── formatters.js      Amount, date, category display formatters
│       └── constants.js       Enums, limits, storage keys
│
├── tests/
│   ├── unit/                  Pure function tests (SmsParser, CsvExporter, formatters)
│   ├── integration/           SQLite and service tests (mocked native modules)
│   └── spec-validation/       Contract tests — acceptance criteria from specs
│
├── .claude/
│   └── CLAUDE.md              Instructions for Claude Code (SDD enforcement)
│
├── README.md                  This file
├── SDD-GUIDE.txt              How to extend the project using SDD
├── how-to-develop-sdd.txt     Beginner workflow: prompts and step-by-step patterns
├── SETUP.txt                  Development environment setup instructions
├── package.json
├── app.json                   Expo config, Android permissions
└── .gitignore
```

---

## How It Works

### SMS Auto-Parsing

1. Android delivers an incoming SMS to the app's background listener
2. The sender ID is checked against an allowlist of known banks and payment apps
3. If allowed, 5 regex patterns are tried in order to extract the amount
4. Merchant name and category are inferred from keywords in the SMS body
5. A duplicate check prevents the same transaction being imported twice
6. The expense is saved to SQLite; a notification snackbar appears in the app

### Google Drive Sync

1. User taps "Sync to Drive" in Settings
2. App signs in via Google OAuth (one-time; token is refreshed automatically after)
3. All expenses are read from SQLite and converted to CSV
4. A folder named `SmartExpense` is created in the user's Drive (once)
5. A timestamped CSV file is uploaded: `expenses_2026-04-28_14-32-00.csv`
6. Each synced expense row is marked with a `synced_at` timestamp

### Authentication

1. On first launch, user sets a 4–6 digit PIN
2. Optionally enables biometric unlock
3. On every subsequent launch, Lock Screen is shown
4. After 60 seconds in the background, the app re-locks automatically
5. After 5 wrong PIN attempts, input is disabled for 30 seconds

---

## Development Approach: Spec Driven Development (SDD)

This project is built with SDD — specs are written before code, and the spec is the single source of truth.

**Before writing any code:**
1. Read the relevant spec file in `specs/`
2. Update the spec if you're adding or changing behavior
3. Write tests that map to spec rules
4. Implement to make the tests pass

See `how-to-develop-sdd.txt` for a beginner-friendly step-by-step guide with copy-paste Claude prompts.
See `SDD-GUIDE.txt` for the complete SDD rules and conventions.

---

## Getting Started

See [SETUP.txt](./SETUP.txt) for the full step-by-step guide. Quick summary:

```bash
# 1. Install dependencies
npm install

# 2. Build and run on Android device / emulator
npx expo run:android

# 3. Run tests (no device needed)
npm test
```

Prerequisites: Node 18+, JDK 17, Android Studio, a Google Cloud project with Drive API enabled.

---

## Data Model (summary)

**Expense**

| Field | Type | Notes |
|---|---|---|
| id | INTEGER | Auto-increment primary key |
| amount | REAL | Positive, max 999999.99, 2dp |
| currency | TEXT | ISO 4217 (INR, USD, EUR…) |
| merchant | TEXT | Optional, max 100 chars |
| category | TEXT | Enum: FOOD, TRANSPORT, SHOPPING, HEALTH, ENTERTAINMENT, UTILITIES, EDUCATION, TRANSFER, OTHER |
| description | TEXT | Optional user note, max 255 chars |
| date | TEXT | ISO 8601, when the expense occurred |
| source | TEXT | "SMS" or "MANUAL" |
| raw_sms | TEXT | Original SMS body (SMS expenses only) |
| synced_at | TEXT | Timestamp of last Drive sync |

---

## Permissions

| Permission | Why |
|---|---|
| `RECEIVE_SMS` | Listen for incoming bank messages in the background |
| `READ_SMS` | Read SMS inbox on first launch for backfill |
| `USE_BIOMETRIC` / `USE_FINGERPRINT` | Optional fingerprint unlock |
| `INTERNET` | Google Drive sync |

The app requests SMS permissions at runtime. If denied, auto-import is disabled but manual entry still works.

---

## Roadmap (post v1)

- [ ] Scheduled automatic sync (daily / weekly)
- [ ] Budget alerts per category
- [ ] Custom SMS sender patterns (user-configurable)
- [ ] Export date range filter
- [ ] iOS support
- [ ] Dark / light theme toggle
- [ ] Receipt photo attachment

---

## Out of Scope (v1)

- iOS
- Bank API / open banking
- Multi-user or shared budgets
- Currency conversion
- Cloud backup of the SQLite database
- Recurring expense automation

---

## License

MIT
