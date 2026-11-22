-- Records when a user accepted the Terms of Service and Privacy Policy (naive UTC, like users.created_at).
-- Additive and idempotent: existing accounts keep NULL (consent was not recorded before this change; no backfill).
ALTER TABLE users ADD COLUMN IF NOT EXISTS terms_accepted_at TIMESTAMP;
