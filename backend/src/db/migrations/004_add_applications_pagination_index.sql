CREATE INDEX IF NOT EXISTS idx_applications_user_applied
  ON applications (user_id, applied_at DESC, id DESC);