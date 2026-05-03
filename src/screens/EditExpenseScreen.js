// Spec ref: specs/05-ui-flows.md — Edit Expense, specs/06-business-rules.md
//
// TODO: On mount: load expense by id via ExpenseRepository.findById()
// TODO: If not found: show "Expense not found" with back link
// TODO: Same form as AddExpense, pre-filled with existing data
// TODO: Cannot edit: source, raw_sms, sms_sender
// TODO: On save: UPDATE via ExpenseRepository.update(), navigate back with snackbar
