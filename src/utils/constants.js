// Spec ref: specs/01-data-models.md, specs/02-sms-parsing.md, specs/06-business-rules.md

export const CATEGORIES = [
  'FOOD', 'TRANSPORT', 'SHOPPING', 'HEALTH',
  'ENTERTAINMENT', 'UTILITIES', 'EDUCATION', 'TRANSFER', 'OTHER',
];

export const CURRENCIES = ['INR', 'USD', 'EUR', 'GBP', 'AED', 'SGD', 'AUD', 'CAD'];

export const DEFAULT_CURRENCY = 'INR';

export const EXPENSE_SOURCES = { SMS: 'SMS', MANUAL: 'MANUAL' };

export const SYNC_STATUS = { PENDING: 'PENDING', SUCCESS: 'SUCCESS', FAILED: 'FAILED' };

// Spec ref: specs/03-auth.md
export const AUTH = {
  PIN_MIN_LENGTH: 4,
  PIN_MAX_LENGTH: 6,
  MAX_PIN_ATTEMPTS: 5,
  LOCKOUT_SECONDS: 30,
  BACKGROUND_LOCK_TIMEOUT_MS: 60_000,
  SECURE_STORE_KEY_PIN: 'app_pin_hash',
  ASYNC_STORAGE_KEY_SETUP: 'auth_setup_complete',
  ASYNC_STORAGE_KEY_BIOMETRIC: 'biometric_enabled',
};

// Spec ref: specs/04-google-drive-sync.md
export const DRIVE = {
  FOLDER_NAME: 'SmartExpense',
  ASYNC_STORAGE_KEY_FOLDER_ID: 'drive_folder_id',
  UPLOAD_TIMEOUT_MS: 30_000,
  SCOPE: 'https://www.googleapis.com/auth/drive.file',
};

// Spec ref: specs/02-sms-parsing.md
export const SMS = {
  ASYNC_STORAGE_KEY_BACKFILL: 'sms_backfill_completed',
  BACKFILL_DAYS: 90,
  DUPLICATE_WINDOW_SECONDS: 60,
};

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
};
