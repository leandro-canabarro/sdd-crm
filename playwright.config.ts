import { defineConfig } from '@playwright/test';

const step = process.env.WORKSHOP_STEP ?? '0';
if (!['0', '2', '3', '4', '5', '6'].includes(step)) {
  throw new Error('WORKSHOP_STEP deve ser 0 (starter) ou um inteiro entre 2 e 6.');
}

export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  use: { baseURL: 'http://127.0.0.1:45173', trace: 'retain-on-failure' },
  webServer: [
    { command: 'npx tsx tests/serve.ts', url: 'http://127.0.0.1:43001/api/health', reuseExistingServer: false },
    {
      command: 'npm run dev -w frontend -- --mode test --host 127.0.0.1',
      url: 'http://127.0.0.1:45173',
      reuseExistingServer: false
    }
  ]
});
