const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

const ALICE = 'Bearer token-alice';

test('GET /orders/:id returns the order to its owner', async () => {
  const res = await request(app).get('/orders/o1').set('Authorization', ALICE);
  assert.equal(res.status, 200);
  assert.equal(res.body.id, 'o1');
});

test('GET /orders/:id returns 403 for another user\'s order', async () => {
  const res = await request(app).get('/orders/o2').set('Authorization', ALICE);
  assert.equal(res.status, 403);
});

test('GET /orders/:id returns 401 without a token', async () => {
  const res = await request(app).get('/orders/o1');
  assert.equal(res.status, 401);
});
