// Spec ref: specs/05-ui-flows.md — Settings, specs/03-auth.md, specs/04-google-drive-sync.md
//
// TODO: Change PIN → verify current PIN first, then PinSetup-style form
// TODO: Biometric toggle → isBiometricAvailable() guard, then enableBiometric()
// TODO: Google Account section: show signed-in email or "Not connected"
// TODO: Sync to Drive button → GoogleDriveService.sync()
// TODO: Sync history → navigate to SyncStatus
// TODO: App version display (from package.json / Constants.expoConfig)
// TODO: Clear all data → PIN re-entry required → ExpenseRepository.clearAll()
//   Confirmation dialog: "This will delete all expenses and settings. Cannot be undone."
