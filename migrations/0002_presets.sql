CREATE TABLE IF NOT EXISTS ga_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  builders INTEGER NOT NULL,
  users INTEGER NOT NULL,
  responses_k INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_ga_presets_owner_time ON ga_presets(owner_user_id, created_at DESC);
