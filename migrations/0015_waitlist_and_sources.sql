-- Waitlist signups for upcoming products (iOS / Workshop Lab / Aether Hub)
-- and privacy-preserving aggregate daily download source counts (no IP/cookie/user ID).
CREATE TABLE waitlist_signups (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product TEXT NOT NULL,
  email TEXT NOT NULL,
  lang TEXT NOT NULL DEFAULT 'zh',
  source TEXT,
  created_at INTEGER NOT NULL,
  UNIQUE (product, email)
);
CREATE INDEX idx_waitlist_product_created ON waitlist_signups (product, created_at DESC);

CREATE TABLE download_source_daily (
  day TEXT NOT NULL,
  app_id TEXT NOT NULL,
  source TEXT NOT NULL,
  requests INTEGER NOT NULL DEFAULT 0 CHECK (requests >= 0),
  PRIMARY KEY (day, app_id, source)
);
