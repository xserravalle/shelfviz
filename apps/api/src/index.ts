import { Hono } from 'hono';

export const app = new Hono();

app.get('/health', (c) =>
  c.json({
    service: 'shelfviz-api',
    status: 'ok',
    version: '0.1.0',
    milestone: 'M0-scaffold',
  }),
);

export default app;
