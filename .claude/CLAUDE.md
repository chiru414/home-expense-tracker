# Claude Instructions — SmartExpense (SDD Project)

## This project strictly follows Spec Driven Development

Read the relevant spec before writing or modifying ANY code.
The spec is the source of truth. Code serves the spec, not the other way around.

## Spec Files — Read These First
| Spec | Governs |
|------|---------|
| [specs/00-overview.md](../specs/00-overview.md) | Goals, tech stack, what is out of scope |
| [specs/01-data-models.md](../specs/01-data-models.md) | SQLite schema, field types, constraints |
| [specs/02-sms-parsing.md](../specs/02-sms-parsing.md) | SMS detection, regex patterns, duplicate rules |
| [specs/03-auth.md](../specs/03-auth.md) | PIN/biometric auth, lock timer, security rules |
| [specs/04-google-drive-sync.md](../specs/04-google-drive-sync.md) | Sync process, CSV format, error handling |
| [specs/05-ui-flows.md](../specs/05-ui-flows.md) | Screens, navigation, user flows, UI states |
| [specs/06-business-rules.md](../specs/06-business-rules.md) | Validation, edge cases, formatting |

## Rules for Claude

1. **Never implement beyond the spec.** If a feature, field, or behavior is not in the spec,
   do not add it. Tell the user: "This isn't in the spec. Update [spec file] first?"

2. **Always cite the spec.** When implementing anything, reference the exact spec section:
   "Implementing per specs/02-sms-parsing.md — Pattern Set, Step 3"

3. **Never change a spec to match broken code.** The spec is right; fix the code.

4. **When generating tests,** derive each test case directly from a spec rule.
   Every rule in the spec should have at least one test case.

5. **When a spec is ambiguous,** surface the ambiguity before writing code. Never guess.

6. **Do not add error handling for scenarios not described in the spec.**
   Only handle error cases that are explicitly listed in a spec file.

7. **Field names must exactly match the spec.** Do not rename fields or use aliases.

8. **Platform scope:** Android only. Do not add iOS-specific code. (specs/00-overview.md)

## Source File → Spec Mapping

| File | Spec |
|------|------|
| src/database/schema.js | specs/01-data-models.md |
| src/database/ExpenseRepository.js | specs/01-data-models.md + specs/06-business-rules.md |
| src/sms/SmsParser.js | specs/02-sms-parsing.md |
| src/sms/SmsListener.js | specs/02-sms-parsing.md |
| src/auth/AuthService.js | specs/03-auth.md |
| src/auth/AuthContext.js | specs/03-auth.md |
| src/sync/CsvExporter.js | specs/04-google-drive-sync.md |
| src/sync/GoogleDriveService.js | specs/04-google-drive-sync.md |
| src/screens/*.js | specs/05-ui-flows.md |
| src/utils/formatters.js | specs/06-business-rules.md |
| src/utils/constants.js | specs/01-data-models.md + specs/06-business-rules.md |

## How to propose a spec change
If the user asks for something not currently in any spec:
> "That's not in the current spec. Should I update [spec/NN-name.md] first, then implement?"

Do not implement the feature until the spec is updated.
