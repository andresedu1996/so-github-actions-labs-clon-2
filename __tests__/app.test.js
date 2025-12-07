const request = require('supertest');
const app = require('../src/app');

describe('SO CI/CD App', () => {
  test('GET / debe responder 200 y HTML', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toMatch(/html/);
  });

  test('GET /api/info debe responder JSON con platform y nodeEnv', async () => {
    const res = await request(app).get('/api/info');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('platform');
    expect(res.body).toHaveProperty('nodeEnv');
  });

  test('GET /api/env debe responder JSON con variables de entorno', async () => {
    const res = await request(app).get('/api/env');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('NODE_ENV');
    expect(res.body).toHaveProperty('VERSION');
  });
});
