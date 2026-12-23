// Each entry moves the database up one version. Never change one that was released: add another.
export const steps = [
  `CREATE TABLE events (
     id TEXT PRIMARY KEY NOT NULL,
     type TEXT NOT NULL,
     timestamp TEXT NOT NULL,
     utc_ms INTEGER NOT NULL,
     schema_version INTEGER NOT NULL,
     body TEXT NOT NULL
   );
   CREATE INDEX events_time ON events (utc_ms);
   CREATE TRIGGER events_no_update BEFORE UPDATE ON events
     BEGIN SELECT RAISE(ABORT, 'events are only added'); END;
   CREATE TRIGGER events_no_delete BEFORE DELETE ON events
     BEGIN SELECT RAISE(ABORT, 'events are only added'); END;
   -- INSERT OR REPLACE would skip the two triggers above.
   CREATE TRIGGER events_no_replace BEFORE INSERT ON events
     WHEN EXISTS (SELECT 1 FROM events WHERE id = NEW.id)
     BEGIN SELECT RAISE(ABORT, 'events are only added'); END;
   CREATE TABLE settings (key TEXT PRIMARY KEY NOT NULL, value TEXT NOT NULL);`,
];

// All missing steps happen together. If one fails, the old data stays as it was.
export async function upgrade(db, all = steps) {
  await db.withExclusiveTransactionAsync(async (transaction) => {
    const { user_version: version } = await transaction.getFirstAsync('PRAGMA user_version');
    if (version > all.length) throw new Error('This data was saved by a newer version of the app.');
    for (const step of all.slice(version)) await transaction.execAsync(step);
    if (version < all.length) await transaction.execAsync(`PRAGMA user_version = ${all.length}`);
  });
}
