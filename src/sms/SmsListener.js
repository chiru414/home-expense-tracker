// Spec ref: specs/02-sms-parsing.md
// Manages Android SMS listening and backfill on first launch.
// Depends on react-native-android-sms-listener (native module).

// TODO: requestSmsPermissions() → Promise<boolean>
//   - Request READ_SMS and RECEIVE_SMS via PermissionsAndroid
//   - Return true if both granted

// TODO: startListener(onExpenseParsed) → unsubscribeFn
//   - Subscribe to incoming SMS via SmsListener.addListener
//   - For each message: call parseSms(), then if matched call onExpenseParsed(result)
//   - onExpenseParsed receives a SmsParseResult; caller is responsible for DB insert
//   - Must catch all errors internally — never propagate to crash the listener
//   - Returns a cleanup function to remove the listener

// TODO: runBackfill(onProgress, onComplete) → Promise<void>
//   - Check AsyncStorage for 'sms_backfill_completed' — skip if already done
//   - Read last 90 days of SMS inbox
//   - Process each message through parseSms()
//   - Insert matched expenses via ExpenseRepository (with duplicate check)
//   - Call onProgress(count) after each batch of 10
//   - Call onComplete(totalImported) when done
//   - Set 'sms_backfill_completed' = true in AsyncStorage
