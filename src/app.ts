import Fastify from 'fastify';

// create Fastify instance
const app = Fastify({ logger: true });

// test route (health check)
app.get('/', async () => {
  return { message: 'API is running' };
});

export default app;
