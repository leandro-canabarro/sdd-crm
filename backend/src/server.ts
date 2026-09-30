import { createApp } from './app.js';

const port = Number(process.env.PORT ?? 3001);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT deve ser um inteiro entre 1 e 65535.');
}
const { app, close } = createApp({ dbPath: process.env.CRM_DB_PATH ?? 'crm.db' });
const server = app.listen(port, '127.0.0.1', () => {
  console.log(`API em http://127.0.0.1:${port}`);
});
server.on('error', (error) => {
  console.error('Não foi possível iniciar a API:', error);
  close();
  process.exitCode = 1;
});
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => server.close(() => close()));
}
