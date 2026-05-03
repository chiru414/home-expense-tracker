// Spec ref: specs/03-auth.md
// React Context for app-wide auth state and background lock timer.

// TODO: Provide AuthContext with:
//   - isLocked: boolean
//   - pinAttempts: number
//   - isLockedOut: boolean (true during 30s lockout)
//   - lockoutSecondsRemaining: number
//   - unlock() — called after successful auth
//   - lockImmediately() — called on logout / clear data
//   - recordFailedAttempt() — increments attempts, triggers lockout at 5

// TODO: Background lock timer (AppState listener at root level)
//   - On AppState → 'background': start 60-second timer
//   - On AppState → 'active': if timer fired → set isLocked = true
//   - On AppState → 'active': if timer still running → cancel timer
//   - Timer must not reference stale state — use a ref for the timeout ID

// TODO: Export useAuth() hook for consuming context
