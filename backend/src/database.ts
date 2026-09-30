import { DatabaseSync } from 'node:sqlite';

export function openDatabase(path: string) {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;');
  db.exec('CREATE TABLE IF NOT EXISTS schema_info (version INTEGER PRIMARY KEY)');
  db.prepare('INSERT OR IGNORE INTO schema_info(version) VALUES (?)').run(1);
  return db;
}
