import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';

import app from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  server = app.listen(0); // portul 0: sistemul alege un port liber
  await once(server, 'listening');
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('GET /api/health raspunde 200', async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.status, 'ok');
});
