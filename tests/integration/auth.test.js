// Integration tests for AuthService — spec ref: specs/03-auth.md
// expo-secure-store and expo-local-authentication are mocked.

// setupPin
// - stores bcrypt hash in secure store (not plaintext)
// - sets auth_setup_complete in AsyncStorage
// - rejects PIN shorter than 4 digits
// - rejects PIN longer than 6 digits
// - rejects non-numeric PIN

// verifyPin
// - returns true for correct PIN
// - returns false for wrong PIN (does not throw)
// - returns false if no PIN has been set (no crash)

// changePin
// - throws if currentPin is wrong
// - updates hash in secure store on success

// isBiometricAvailable
// - returns false if hasHardware = false
// - returns false if isEnrolled = false
// - returns true only when both true

// isSetupComplete
// - returns false before setupPin is called
// - returns true after setupPin is called

// enableBiometric / isBiometricEnabled
// - toggle is stored and retrieved correctly
