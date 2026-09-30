import express, { Router } from 'express';
import { openDatabase } from './database.js';
import { businessToday } from './shared/clock.js';
import { errorHandler, notFound } from './shared/http.js';

export interface AppOptions {
  dbPath?: string;
  today?: () => string;
}

/**
 * Layering contract: modules/<domain>/{routes,service,repository}.ts.
 * Routes parse HTTP and call services; services own business rules;
 * repositories are the only code that touches SQLite. Mount routers below.
 */
export function createApp({ dbPath = ':memory:', today = () => businessToday() }: AppOptions = {}) {
  const db = openDatabase(dbPath);
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  const api = Router();
  api.get('/health', (_req, res) => {
    db.prepare('SELECT version FROM schema_info').get();
    res.json({ status: 'ok', application: 'crm-workshop-starter' });
  });
  // Mount domain routers here, e.g. api.use('/customers', customersRouter({ db, today })).
  void today;
  app.use('/api', api);

  app.use(notFound);
  app.use(errorHandler);
  return { app, close: () => db.close() };
}
