import Fastify from 'fastify';
import cors from '@fastify/cors';
import fastifyStatic from '@fastify/static';
import cron from 'node-cron';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { registerApiRoutes } from './routes/api.js';
import { registerEventRoute } from './routes/events.js';
import { runMarketJob } from './jobs/fetchMarkets.js';
import { runNewsJob } from './jobs/fetchNews.js';
import { runWeatherJob } from './jobs/fetchWeather.js';
import { runFactsJob } from './jobs/fetchFacts.js';
import { runDockerJob, runSystemJob } from './jobs/collectSystem.js';

const app = Fastify({ logger: true });
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SERVER_ROOT = path.resolve(__dirname, '..');

await app.register(cors, { origin: process.env.CORS_ORIGIN?.split(',') ?? true });
await registerApiRoutes(app);
await registerEventRoute(app);

const webDist = path.resolve(SERVER_ROOT, '..', 'web', 'dist');
if (fs.existsSync(webDist)) {
  await app.register(fastifyStatic, { root: webDist, prefix: '/' });
  app.get('/*', async (_, reply) => reply.sendFile('index.html'));
}

app.get('/health', async () => ({ ok: true, now: new Date().toISOString() }));

async function bootstrapJobs() {
  await Promise.all([runMarketJob(), runNewsJob(), runWeatherJob(), runFactsJob(), runSystemJob(), runDockerJob()]);

  cron.schedule('*/3 * * * * *', () => {
    runSystemJob().catch((error) => app.log.error(error, 'system job failed'));
  });
  cron.schedule('*/30 * * * * *', () => {
    runMarketJob().catch((error) => app.log.error(error, 'market job failed'));
    runDockerJob().catch((error) => app.log.error(error, 'docker job failed'));
  });
  cron.schedule('*/10 * * * *', () => {
    runNewsJob().catch((error) => app.log.error(error, 'news job failed'));
  });
  cron.schedule('0 * * * *', () => {
    runWeatherJob().catch((error) => app.log.error(error, 'weather job failed'));
  });
  cron.schedule('0 0 * * *', () => {
    runFactsJob().catch((error) => app.log.error(error, 'facts job failed'));
  });
}

const port = Number(process.env.PORT ?? 3000);
const host = process.env.HOST ?? '0.0.0.0';

bootstrapJobs().catch((error) => app.log.error(error, 'bootstrap failed'));

app.listen({ port, host }).catch((error) => {
  app.log.error(error);
  process.exit(1);
});
