import { buildApp } from './app.js';

// This computer only. Do not open it to the home network before the PIN exists (task 4).
const app = buildApp({ logger: { level: 'warn' } });
const address = await app.listen({ host: '127.0.0.1', port: Number(process.env.PORT ?? 4310) });
console.log(`Calm Companion: ${address}`);
