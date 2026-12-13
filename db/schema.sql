-- The two tables behind operatorled.org's support button and comment box.
-- Apply locally:  npx wrangler d1 execute olsd --local --file db/schema.sql
-- Apply live:     npx wrangler d1 execute olsd --remote --file db/schema.sql
-- No names, no IP addresses, no cookies. Email is empty unless the person gave one.

-- One row per click of "I support this".
CREATE TABLE IF NOT EXISTS supports (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  token      TEXT NOT NULL,  -- random; lets only the same browser add an email to its own support
  email      TEXT,           -- empty unless they left one to try the way of working
  source     TEXT            -- where they came from (the link's tag, or the referring site), if known
);

-- One row per comment. Private: never shown on the page.
CREATE TABLE IF NOT EXISTS comments (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  text       TEXT NOT NULL CHECK (length(text) BETWEEN 1 AND 4000),
  email      TEXT,           -- empty unless they want a reply
  source     TEXT
);
