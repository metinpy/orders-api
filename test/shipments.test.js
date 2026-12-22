const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');

const ALICE = 'Bearer token-alice';

test('GET /shipments/:id returns the shipment to its owner', async () => {
  const res = await request(app).get('/shipments/s1').set('Authorization', ALICE);
  assert.equal(res.status, 200);
  assert.equal(res.body.id, 's1');
});

test('GET /shipments/:id returns 403 for another user\'s shipment', async () => {
  const res = await request(app).get('/shipments/s2').set('Authorization', ALICE);
  assert.equal(res.status, 403);
});
