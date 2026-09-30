import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import express from 'express';
import { fixture } from '../tests/helpers/app-fixture.mjs';

test('the legacy SQL is applied before the current app opens and survives restarts', async () => {
  let path;
  let closed = 0;
  await fixture(async ({ api, dbPath, setToday, restart }) => {
    path = dbPath;
    for (const [index, day] of ['2030-06-15', '2030-06-16', '2030-06-17'].entries()) {
      if (index > 0) {
        setToday(day);
        await restart();
      }
      assert.deepEqual(await api('probe'), { value: 'preserved', day });
    }
  }, {
    legacySQL: "CREATE TABLE legacy_probe (value TEXT NOT NULL); INSERT INTO legacy_probe VALUES ('preserved');",
    appFactory: ({ dbPath, today }) => {
      const db = new DatabaseSync(dbPath, { readOnly: true });
      const { value } = db.prepare('SELECT value FROM legacy_probe').get();
      const day = today();
      const app = express();
      app.get('/api/probe', (_req, res) => res.json({ value, day }));
      return { app, close: () => { db.close(); closed++; } };
    }
  });
  assert.equal(closed, 3);
  assert.equal(existsSync(path), false);
});

test('invalid or empty legacy SQL fails explicitly before the scenario runs', async () => {
  for (const legacySQL of ['', ' ', 'THIS IS NOT SQL']) {
    let ran = false;
    await assert.rejects(fixture(async () => { ran = true; }, { legacySQL }));
    assert.equal(ran, false);
  }
});

test('scenario failures are propagated and temporary databases are removed', async () => {
  let path;
  await assert.rejects(fixture(async ({ dbPath }) => {
    path = dbPath;
    throw new Error('Expected scenario failure');
  }), /Expected scenario failure/);
  assert.equal(existsSync(path), false);
});
