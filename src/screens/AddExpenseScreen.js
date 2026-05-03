// Spec ref: specs/05-ui-flows.md — Add Expense, specs/06-business-rules.md
//
// TODO: Fields: amount (numeric), currency (dropdown), category (chip grid),
//               merchant (text), date+time (picker), description (textarea)
// TODO: Defaults: date = now, currency = last used (AsyncStorage) or INR
// TODO: Validate on submit per specs/06-business-rules.md
// TODO: Show inline field errors on validation failure
// TODO: On success: INSERT with source = 'MANUAL', navigate back with snackbar
