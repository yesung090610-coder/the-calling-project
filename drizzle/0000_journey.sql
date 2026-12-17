CREATE TABLE calling_saves (
 owner TEXT PRIMARY KEY NOT NULL,
 rev INTEGER NOT NULL,
 payload TEXT NOT NULL,
 previous TEXT,
 saved_ms INTEGER NOT NULL
);
