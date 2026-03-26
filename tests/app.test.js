'use strict';

const request = require('supertest');
const app = require('../src/app');

describe('GET /', () => {
  it('should return Hello World message with status ok', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Hello, World!', status: 'ok' });
  });
});

describe('GET /health', () => {
  it('should return healthy status', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
    expect(typeof res.body.uptime).toBe('number');
  });
});

describe('POST /echo', () => {
  it('should echo back the request body', async () => {
    const payload = { foo: 'bar', num: 42 };
    const res = await request(app)
      .post('/echo')
      .send(payload)
      .set('Content-Type', 'application/json');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ echo: payload });
  });

  it('should echo an empty body', async () => {
    const res = await request(app)
      .post('/echo')
      .send({})
      .set('Content-Type', 'application/json');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ echo: {} });
  });
});

describe('GET /greet/:name', () => {
  it('should greet the provided name', async () => {
    const res = await request(app).get('/greet/Alice');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Hello, Alice!' });
  });

  it('should greet another name', async () => {
    const res = await request(app).get('/greet/DevOps');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: 'Hello, DevOps!' });
  });
});
