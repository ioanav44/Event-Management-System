import { test } from 'node:test';
import assert from 'node:assert/strict';

import { buildSeedData } from '../scripts/seedData.js';

const now = new Date('2027-01-10T12:00:00Z');
const { categories, users, events, tickets } = buildSeedData(now);
const sum = (object) => Object.values(object).reduce((total, number) => total + number, 0);
const getIds = (data) => Object.values(data).flat().map(({ id }) => id);

test('genereaza numarul cerut de documente, cu ID-uri seed-* stabile', () => {
  assert.equal(categories.length, 6);
  assert.equal(events.length, 40);
  assert.equal(users.filter(({ data }) => data.role === 'organizer').length, 2);
  assert.equal(users.filter(({ data }) => data.role === 'participant').length, 10);
  assert.ok(tickets.length > 0);

  const ids = getIds({ categories, users, events, tickets });
  assert.ok(ids.every((id) => id.startsWith('seed-')));
  assert.equal(new Set(ids).size, ids.length);
  // Alta zi: aceleasi documente, altfel o rulare noua ar lasa bilete vechi in baza.
  assert.deepEqual(getIds(buildSeedData(new Date('2027-08-01T05:00:00Z'))), ids);
});

test('evenimentele respecta modelul si contin copia categoriei', () => {
  for (const { data } of events) {
    const category = categories.find(({ id }) => id === data.category.id);
    assert.deepEqual(data.category, {
      id: category.id,
      name: category.data.name,
      color: category.data.color,
    });
    assert.deepEqual(Object.keys(data.venue).sort(), ['address', 'city', 'name']);
    assert.ok(data.title && data.organizer.uid);
    assert.ok(data.endsAt.toMillis() > data.startsAt.toMillis());
    const prices = Object.values(data.ticketTypes).map(({ price }) => price);
    assert.equal(data.minPrice, Math.min(...prices));
  }
});

test('locurile, biletele si contoarele sunt coerente', () => {
  for (const { id, data } of events) {
    const eventTickets = tickets.filter((ticket) => ticket.data.event.id === id);
    for (const [type, { capacity }] of Object.entries(data.ticketTypes)) {
      const used = eventTickets.filter(
        (ticket) => ticket.data.ticketType === type && ticket.data.status !== 'cancelled',
      );
      assert.equal(data.seats.sold[type], used.length);
      assert.equal(data.seats.available[type] + data.seats.sold[type], capacity);
      assert.ok(data.seats.available[type] >= 0);
    }
    assert.equal(data.totalAvailable, sum(data.seats.available));

    const buyers = eventTickets.map((ticket) => ticket.data.user.uid);
    assert.equal(new Set(buyers).size, buyers.length);
  }
  for (const { id, data } of categories) {
    assert.equal(data.eventCount, events.filter((event) => event.data.category.id === id).length);
  }
});

test('ordinea in timp este credibila: cont, eveniment, bilet, inceputul evenimentului', () => {
  for (const { data: ticket } of tickets) {
    const event = events.find(({ id }) => id === ticket.event.id).data;
    const user = users.find(({ id }) => id === ticket.user.uid).data;
    const times = [user.createdAt, event.createdAt, ticket.createdAt, event.startsAt];
    const millis = times.map((time) => time.toMillis());
    assert.deepEqual(millis, millis.toSorted((a, b) => a - b));
    assert.ok(ticket.createdAt.toMillis() < now.getTime());
  }
});

test('datele acopera cazurile din demonstratie', () => {
  const has = (condition) => events.some(({ data }) => condition(data));
  const isPublished = (data) => data.status === 'published';

  assert.ok(has((data) => isPublished(data) && data.minPrice === 0));
  assert.ok(has((data) => isPublished(data) && data.totalAvailable === 0));
  assert.ok(has((data) => data.status === 'draft'));
  assert.ok(has((data) => data.status === 'cancelled'));
  assert.ok(has((data) => isPublished(data) && data.endsAt.toMillis() < now.getTime()));
  assert.ok(has((data) => isPublished(data) && data.startsAt.toMillis() > now.getTime()));
});
