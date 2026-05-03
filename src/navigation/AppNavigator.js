// Spec ref: specs/05-ui-flows.md — Navigation Structure
// Root navigator: shows PinSetup on first launch, Lock on every subsequent launch,
// then Main tab navigator once authenticated.

// TODO: Implement Root Stack Navigator
//   - On mount: check isSetupComplete() from AuthService
//   - If not complete → navigate to PinSetup
//   - If complete → navigate to Lock
//   - After successful unlock → navigate to Main (bottom tabs)

// TODO: Implement Main Bottom Tab Navigator with 3 tabs:
//   - Dashboard (icon: home)
//   - Expenses (icon: list) — stack: ExpenseList → EditExpense, AddExpense (modal)
//   - Settings (icon: settings) — stack: Settings → SyncStatus

// TODO: Lock screen must block back navigation (hardware back = no-op)
// TODO: Tab navigator must not be accessible until auth passes
