import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { createApp } from '../../backend/src/app.ts';

export async function fixture(run, { useDefaultClock = false, legacySQL, appFactory = createApp } = {}) {
  const dir = await mkdtemp(join(tmpdir(), 'crm-contract-'));
  const dbPath = join(dir, 'test.db');
  let clock = '2030-06-15';
  let runtime;
  let server;
  let url;
  async function start() {
    runtime = appFactory({ dbPath, ...(useDefaultClock ? {} : { today: () => clock }) });
    server = runtime.app.listen(0, '127.0.0.1');
    await once(server, 'listening');
    url = `http://127.0.0.1:${server.address().port}`;
  }
  async function stop() {
    try {
      if (server) await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
    } finally {
      runtime?.close();
      server = undefined;
      runtime = undefined;
    }
  }
  const api = async (path, method = 'GET', body, expected = 200) => {
    const response = await fetch(`${url}/api/${path}`, {
      method, headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body)
    });
    const result = await response.json();
    assert.equal(response.status, expected, `${method} ${path}: ${JSON.stringify(result)}`);
    if (expected >= 400) {
      assert.equal(typeof result.error?.message, 'string');
      assert.ok(result.error.message.length);
      assert.equal(typeof result.error.code, 'string');
    }
    return result;
  };
  try {
    if (legacySQL !== undefined) {
      assert.equal(typeof legacySQL, 'string', 'O banco anterior deve ser definido por SQL.');
      assert.ok(legacySQL.trim(), 'O SQL do banco anterior não pode estar vazio.');
      const db = new DatabaseSync(dbPath);
      try {
        db.exec(legacySQL);
      } finally {
        db.close();
      }
    }
    await start();
    await run({ api, dbPath, setToday: value => { clock = value; }, restart: async () => { await stop(); await start(); } });
  } finally {
    try {
      await stop();
    } finally {
      await rm(dir, { recursive: true });
    }
  }
}
