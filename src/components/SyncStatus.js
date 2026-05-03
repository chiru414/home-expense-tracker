// Spec ref: specs/04-google-drive-sync.md — Sync State (UI)
// Props: lastSyncedAt, status, onPress
//
// TODO: Render a compact badge/button for use in Dashboard header
// TODO: States per spec table:
//   - 'never'    → "Never synced" (grey dot)
//   - 'syncing'  → spinner + "Syncing..."
//   - 'success'  → "Last synced: [date]" (green dot)
//   - 'failed'   → "Sync failed — tap to retry" (red dot)
//   - 'unsigned' → "Sign in with Google" (blue)
// TODO: onPress navigates to SyncStatus screen
