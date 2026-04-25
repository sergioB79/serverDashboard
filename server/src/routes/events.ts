import { FastifyInstance } from 'fastify';
import { eventBus } from '../services/eventBus.js';
import { cache } from '../services/cache.js';

export async function registerEventRoute(app: FastifyInstance) {
  app.get('/events', async (request, reply) => {
    reply.raw.setHeader('Content-Type', 'text/event-stream');
    reply.raw.setHeader('Cache-Control', 'no-cache');
    reply.raw.setHeader('Connection', 'keep-alive');
    reply.raw.flushHeaders();

    reply.raw.write(`event: snapshot\ndata: ${JSON.stringify(cache.snapshot())}\n\n`);

    const unsubscribe = eventBus.subscribe((event, payload) => {
      reply.raw.write(`event: ${event}\ndata: ${JSON.stringify(payload)}\n\n`);
    });

    const heartbeat = setInterval(() => {
      reply.raw.write('event: heartbeat\ndata: {}\n\n');
    }, 15000);

    request.raw.on('close', () => {
      clearInterval(heartbeat);
      unsubscribe();
      reply.raw.end();
    });

    return reply;
  });
}
