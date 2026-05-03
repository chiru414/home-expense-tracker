// Spec ref: specs/05-ui-flows.md — Lock Screen, specs/03-auth.md
//
// TODO: On mount:
//   - If biometric enabled and available → trigger authenticateWithBiometric()
//   - On biometric 'success' → call unlock(), navigate to Dashboard
//   - On biometric 'cancelled' or 'failed' → show PIN input
//
// TODO: Render numeric PIN pad (0–9 + backspace)
//   - Masked dots showing entered digit count
//   - Submit auto-triggers when PIN reaches max length
//
// TODO: On incorrect PIN → shake animation, show "Incorrect PIN (X left)"
// TODO: On 5th wrong attempt → show lockout countdown (30s)
// TODO: Hardware back press → no-op (BackHandler)
// TODO: No expense data visible on this screen
