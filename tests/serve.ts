import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp } from '../backend/src/app.js';
const dir = mkdtempSync(join(tmpdir(), 'crm-browser-'));
const { app, close } = createApp({ dbPath: join(dir, 'browser.db'), today: () => '2030-06-15' });
let cleaned = false;
function cleanup() {
  if (cleaned) return;
  cleaned = true;
  close();
  rmSync(dir, { recursive: true });
}
const server = app.listen(43001, '127.0.0.1', () => console.log('API de teste pronta.'));
server.on('error', error => { console.error(error); cleanup(); process.exitCode = 1; });
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => server.close(cleanup));
}
process.once('exit', cleanup);
