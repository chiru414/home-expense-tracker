// Spec ref: specs/04-google-drive-sync.md
// Handles Google Sign-In and Drive API upload.

// TODO: signIn() → Promise<void>
//   - Configure GoogleSignin with Drive scope (drive.file)
//   - Call GoogleSignin.signIn()

// TODO: signOut() → Promise<void>
//   - Call GoogleSignin.signOut()
//   - Clear AsyncStorage 'drive_folder_id'

// TODO: isSignedIn() → Promise<boolean>
//   - Call GoogleSignin.isSignedIn()

// TODO: getAccessToken() → Promise<string>
//   - Call GoogleSignin.getTokens(), return accessToken
//   - If token expired, GoogleSignin handles refresh automatically

// TODO: ensureDriveFolder(accessToken) → Promise<string> (returns folder ID)
//   - Check AsyncStorage 'drive_folder_id'
//   - If found: verify folder still exists via Drive API
//   - If not found or invalid: create folder 'SmartExpense', cache ID, return it
//   - Endpoint: POST https://www.googleapis.com/drive/v3/files

// TODO: uploadCsv(accessToken, folderId, filename, csvContent) → Promise<string> (file ID)
//   - Use multipart upload to Drive API
//   - Endpoint: POST https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart
//   - Set parent to folderId
//   - Timeout: 30 seconds — throw 'SYNC_TIMEOUT' error if exceeded
//   - Return the created file's ID

// TODO: sync() → Promise<SyncResult>
//   - Orchestrates the full sync flow per specs/04-google-drive-sync.md Step by Step
//   - Returns { status, recordCount, driveFileId, error }
