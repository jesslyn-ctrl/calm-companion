import { DatabaseSync } from 'node:sqlite';

// Real SQLite, with the same methods as expo-sqlite that the app uses.
export function openTestDatabase(path = ':memory:') {
  const raw = new DatabaseSync(path);
  const db = {
    execAsync: async (sql) => raw.exec(sql),
    runAsync: async (sql, ...params) => raw.prepare(sql).run(...params),
    getFirstAsync: async (sql, ...params) => raw.prepare(sql).get(...params) ?? null,
    getAllAsync: async (sql, ...params) => raw.prepare(sql).all(...params),
    withExclusiveTransactionAsync: async (task) => {
      raw.exec('BEGIN');
      try {
        await task(db);
        raw.exec('COMMIT');
      } catch (error) {
        raw.exec('ROLLBACK');
        throw error;
      }
    },
    closeAsync: async () => raw.close(),
  };
  return db;
}
