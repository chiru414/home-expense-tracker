# SmartExpense — Product Overview Spec

## Purpose
An Android mobile app that automatically detects and parses expense-related SMS messages
from banks and payment providers, stores them locally, and syncs them to Google Drive as CSV.

## Core Feature Set (v1)
1. **SMS Auto-Parsing** — background listener reads incoming SMS and extracts expense data
2. **Local Storage** — parsed expenses stored in SQLite on-device
3. **Manual Entry** — user can add or correct expenses manually
4. **Authentication** — PIN or biometric lock to protect the app
5. **Google Drive Sync** — on-demand export of all expenses as a CSV to the user's Drive

## Tech Stack
| Layer          | Technology                                      |
|----------------|-------------------------------------------------|
| Framework      | React Native (Expo bare workflow)               |
| Local DB       | expo-sqlite (SQLite — lightweight, on-device)   |
| Authentication | expo-local-authentication (PIN + biometric)     |
| SMS Reading    | react-native-android-sms-listener (background)  |
| Google Auth    | @react-native-google-signin/google-signin       |
| Google Drive   | Google Drive REST API v3                        |
| Navigation     | @react-navigation/native (stack + bottom tabs)  |
| State          | React Context + useReducer (no external store)  |
| Testing        | Jest + @testing-library/react-native            |

## Platform
- Android only (v1)
- Minimum SDK: Android 8.0 (API 26)
- Target SDK: Android 14 (API 34)
- iOS is explicitly out of scope for v1

## Out of Scope (v1)
- iOS support
- Bank API / open banking integrations
- Automatic recurring sync (user triggers manually)
- Multi-user or family sharing
- Currency conversion
- Budget / spending limit alerts
- Receipt photo capture
- Cloud backup of the SQLite database

## Assumptions
- User has an Android device with SMS permissions grantable
- User has a Google account for Drive sync
- SMS messages from banks follow predictable patterns (see specs/02-sms-parsing.md)
- App is single-user; no server backend required
- Sync creates a new CSV file on Drive each time (does not append/merge)

## Success Criteria
- Incoming bank SMS is detected within 5 seconds and parsed into an expense record
- Parsing accuracy ≥ 90% on the SMS patterns defined in specs/02-sms-parsing.md
- All data persists across app restarts (SQLite)
- Auth lock engages when app goes to background for > 60 seconds
- CSV sync completes within 10 seconds for up to 10,000 expense records
- App launches cold in under 3 seconds on a mid-range Android device

## Spec Index
| File | Description |
|------|-------------|
| [01-data-models.md](./01-data-models.md)         | Data shapes and field constraints |
| [02-sms-parsing.md](./02-sms-parsing.md)         | SMS detection and parsing rules |
| [03-auth.md](./03-auth.md)                       | Authentication and lock rules |
| [04-google-drive-sync.md](./04-google-drive-sync.md) | Sync behavior and CSV format |
| [05-ui-flows.md](./05-ui-flows.md)               | Screens, navigation, UI states |
| [06-business-rules.md](./06-business-rules.md)   | Validation and business logic |
