// Spec ref: specs/03-auth.md
// Handles PIN hashing, verification, biometric auth, and app lock state.
// Uses expo-secure-store for PIN hash and expo-local-authentication for biometric.

// TODO: setupPin(pin) → Promise<void>
//   - Validate pin: 4–6 digits, numeric only
//   - Hash with bcrypt (cost factor 10)
//   - Store in expo-secure-store under key 'app_pin_hash'
//   - Set AsyncStorage 'auth_setup_complete' = true

// TODO: verifyPin(pin) → Promise<boolean>
//   - Retrieve hash from expo-secure-store
//   - Compare with bcrypt.compare(pin, hash)
//   - Returns true/false — never throws on mismatch

// TODO: changePin(currentPin, newPin) → Promise<void>
//   - Verify currentPin first; throw if invalid
//   - Hash newPin and overwrite in expo-secure-store

// TODO: isBiometricAvailable() → Promise<boolean>
//   - Check hasHardwareAsync AND isEnrolledAsync

// TODO: authenticateWithBiometric() → Promise<'success' | 'cancelled' | 'failed'>
//   - Prompt with title "Verify your identity"
//   - Map result to the three states above

// TODO: isSetupComplete() → Promise<boolean>
//   - Check AsyncStorage 'auth_setup_complete'

// TODO: enableBiometric(enabled: boolean) → Promise<void>
//   - Set AsyncStorage 'biometric_enabled' = true/false

// TODO: isBiometricEnabled() → Promise<boolean>
//   - Read AsyncStorage 'biometric_enabled'
