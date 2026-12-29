import { test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

import express from 'express';

// Calea catre cheie se schimba INAINTE de incarcarea aplicatiei, altfel testele ar folosi
// cheia si baza de date reale. De aceea modulele aplicatiei se incarca aici, cu import().
const MISSING_KEY = 'cheie-inexistenta.json';
process.env.FIREBASE_SERVICE_ACCOUNT_PATH = MISSING_KEY;
process.env.NODE_ENV = 'test'; // in productie, errorHandler ascunde mesajele erorilor 5xx

const { default: app } = await import('../src/app.js');
const { createHealthRouter } = await import('../src/routes/health.js');

// Porneste aplicatia pe un port liber, trimite o cerere GET si opreste serverul.
async function get(testApp, path) {
  const server = testApp.listen(0);
  await once(server, 'listening');
  try {
    const response = await fetch(`http://localhost:${server.address().port}${path}`);
    return { status: response.status, body: await response.json() };
  } finally {
    server.close();
  }
}

test('GET /api/health raspunde 200 fara cheia Firebase', async () => {
  const { status, body } = await get(app, '/api/health');

  assert.equal(status, 200);
  assert.equal(body.status, 'ok');
});

test('GET /api/health/db raspunde 503 fara detalii interne cand cheia lipseste', async () => {
  const { status, body } = await get(app, '/api/health/db');

  assert.equal(status, 503);
  assert.equal(body.error, 'Baza de date nu este disponibilă');
  assert.ok(!JSON.stringify(body).includes(MISSING_KEY));
});

test('GET /api/health/db raspunde 200 cand baza de date raspunde', async () => {
  const testApp = express();
  testApp.use('/api/health', createHealthRouter(async () => {}));

  const { status, body } = await get(testApp, '/api/health/db');

  assert.equal(status, 200);
  assert.deepEqual(body, { status: 'ok', database: 'firestore' });
});
