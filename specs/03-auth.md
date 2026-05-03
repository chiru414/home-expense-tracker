# Authentication Spec

## Mechanism
- Primary: Device biometric (fingerprint / face unlock) via expo-local-authentication
- Fallback: 4–6 digit PIN (user-defined on first setup)
- No server-side accounts — authentication is entirely local and device-bound
- No password recovery — if PIN is forgotten, user must clear app data (data loss acknowledged)

## First Launch Setup
1. On first launch, app shows PIN setup screen
2. User enters a PIN (4–6 digits)
3. User confirms PIN (must match)
4. PIN is stored as bcrypt hash in expo-secure-store (not SQLite, not AsyncStorage)
5. User is offered the option to enable biometric auth (if device supports it)
6. On completion, app navigates to Dashboard
7. First launch flag stored: `auth_setup_complete = true` in AsyncStorage

## Login Flow
1. On every app launch, show the Lock Screen
2. If biometric is enabled and available → prompt biometric immediately
3. If biometric fails or is unavailable → show PIN input
4. On correct PIN → unlock and navigate to Dashboard
5. On incorrect PIN → increment attempt counter
6. After 5 incorrect PIN attempts → lock for 30 seconds before allowing retry
7. Attempt counter resets on successful unlock

## App Lock (Background Lock)
- When app goes to background (AppState = "background"), start a 60-second timer
- If app returns to foreground within 60 seconds → no re-auth required
- If app returns to foreground after 60 seconds → show Lock Screen, require re-auth
- Timer is cancelled if app returns to foreground before it fires
- Timer must survive React component unmounts — managed at app root level

## PIN Storage Rules
- PIN stored as bcrypt hash in expo-secure-store under key `app_pin_hash`
- Cost factor: 10
- Plaintext PIN never written to logs, state, or storage
- expo-secure-store uses Android Keystore — hardware-backed on supported devices

## Biometric Rules
- Biometric is offered only if `expo-local-authentication` reports `hasHardwareAsync = true`
  AND `isEnrolledAsync = true`
- Biometric auth prompt title: "Verify your identity"
- On biometric cancel → fall back to PIN input
- Biometric preference stored in AsyncStorage: `biometric_enabled = true/false`
- If device biometric changes (e.g., new fingerprint enrolled) → next biometric attempt will
  fail gracefully and fall back to PIN (OS handles this transparently)

## PIN Change Flow
1. User navigates to Settings → Change PIN
2. Must verify current PIN first (standard lock screen)
3. Enter new PIN (4–6 digits)
4. Confirm new PIN
5. On match → update bcrypt hash in expo-secure-store
6. Show "PIN updated successfully" confirmation

## What Auth Does NOT Protect
- SMS listener continues to run in the background regardless of lock state
- Expenses can be saved to the database while the app is locked (background SMS parsing)
- The Drive sync button is inside the authenticated app — cannot trigger while locked

## Security Notes
- App must not display any expense data on the Lock Screen
- Lock screen must block navigation — no back-press bypass
- expo-secure-store values survive app reinstall on Android (backed by Keystore) — this is
  acceptable for v1; users may need to reset PIN after device wipe
