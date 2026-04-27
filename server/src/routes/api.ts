import { FastifyInstance } from 'fastify';
import { cache } from '../services/cache.js';

export async function registerApiRoutes(app: FastifyInstance) {
  app.get('/api/snapshot', async () => cache.snapshot());
  app.get('/api/markets', async () => ({ markets: cache.getMarkets() }));
  app.get('/api/news', async () => ({ news: cache.getNews() }));
  app.get('/api/weather', async () => ({ weather: cache.getSingleton('weather_cache', {}) }));
  app.get('/api/facts', async () => ({ facts: cache.getSingleton('daily_facts', {}) }));
  app.get('/api/system', async () => ({ system: cache.getSingleton('system_metrics', {}) }));
  app.get('/api/docker', async () => ({ docker: cache.getSingleton('docker_status', []) }));
  app.get('/api/calendar', async () => ({
    calendar: [
      { title: 'Homelab maintenance window', time: '22:00', date: new Date().toISOString().slice(0, 10) }
    ]
  }));
}
