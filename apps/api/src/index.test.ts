import { describe, expect, it } from 'vitest';
import { app } from './index.js';

describe('@shelfviz/api health route', () => {
  it('returns ok JSON payload', async () => {
    const res = await app.request('/health');
    expect(res.status).toBe(200);
    const body = (await res.json()) as { status: string; service: string };
    expect(body.service).toBe('shelfviz-api');
    expect(body.status).toBe('ok');
  });
});
