import { fileURLToPath } from 'node:url';
import Fastify from 'fastify';
import files from '@fastify/static';
import { cards } from './cards.js';

export function buildApp(options = {}) {
  const app = Fastify(options);
  app.register(files, { root: fileURLToPath(new URL('../web', import.meta.url)) });
  app.get('/api/health', () => ({ ok: true }));
  app.get('/api/cards', () => cards);
  return app;
}
