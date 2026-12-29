// Genereaza toate documentele de test in memorie, fara acces la baza de date.
import { randomBytes } from 'node:crypto';

import { fakerRO } from '@faker-js/faker';
import { Timestamp } from 'firebase-admin/firestore';

import { CATEGORIES, ORGANIZERS, VENUES } from './seedContent.js';

const EVENT_COUNT = 40;
const PARTICIPANT_COUNT = 10;
const DAY_MS = 24 * 60 * 60 * 1000;
const HOUR_MS = 60 * 60 * 1000;
// Conturile si categoriile exista inaintea celui mai vechi eveniment (120 de zile + 30 pana la eveniment).
const ACCOUNT_AGE_DAYS = 200;
const EVENT_LEAD_DAYS = 30;

const pad = (number, length) => String(number).padStart(length, '0');
const daysAfter = (date, days) => new Date(date.getTime() + days * DAY_MS);
const sum = (numbers) => numbers.reduce((total, number) => total + number, 0);

// Cazurile speciale au pozitii fixe, ca sa existe la fiecare rulare.
function getScenario(number) {
  if (number <= 4) return 'past';
  if (number <= 6) return 'draft';
  if (number <= 8) return 'cancelled';
  if (number <= 11) return 'soldOut';
  if (number <= 15) return 'free';
  return 'regular';
}

const TICKET_STATUS = { past: 'checked_in', cancelled: 'cancelled' };

function buildUsers(now) {
  const createdAt = Timestamp.fromDate(daysAfter(now, -ACCOUNT_AGE_DAYS));
  const organizers = ORGANIZERS.map(({ id, displayName }) => ({
    id,
    data: { displayName, email: `${id}@example.com`, role: 'organizer', createdAt },
  }));
  const participants = Array.from({ length: PARTICIPANT_COUNT }, (_, index) => {
    const id = `seed-user-${pad(index + 1, 2)}`;
    return {
      id,
      data: {
        displayName: `${fakerRO.person.firstName()} ${fakerRO.person.lastName()}`,
        email: `${id}@example.com`,
        role: 'participant',
        createdAt,
      },
    };
  });
  return { organizers, participants };
}

function buildTicketTypes(scenario) {
  if (scenario === 'free') {
    return {
      general: {
        label: 'Acces general',
        price: 0,
        capacity: fakerRO.number.int({ min: 30, max: 100 }),
      },
    };
  }
  const price = fakerRO.number.int({ min: 2, max: 12 }) * 5;
  const soldOut = scenario === 'soldOut';
  return {
    student: {
      label: 'Student',
      price,
      capacity: soldOut ? 3 : fakerRO.number.int({ min: 20, max: 60 }),
    },
    standard: {
      label: 'Standard',
      price: price * 2,
      capacity: soldOut ? 2 : fakerRO.number.int({ min: 10, max: 40 }),
    },
  };
}

// Alege cine are bilet si de ce tip. Fiecare participant apare cel mult o data.
function chooseBuyers(scenario, ticketTypes, participants) {
  if (scenario === 'draft') return [];
  if (scenario === 'soldOut') {
    const seats = Object.entries(ticketTypes).flatMap(([type, { capacity }]) =>
      Array(capacity).fill(type),
    );
    const buyers = fakerRO.helpers.arrayElements(participants, seats.length);
    return buyers.map((user, index) => ({ user, type: seats[index] }));
  }
  const buyers = fakerRO.helpers.arrayElements(participants, { min: 1, max: 4 });
  return buyers.map((user) => ({
    user,
    type: fakerRO.helpers.arrayElement(Object.keys(ticketTypes)),
  }));
}

// Locurile se numara din bilete, deci nu se pot contrazice cu ele.
function countSeats(ticketTypes, tickets) {
  const available = {};
  const sold = {};
  for (const [type, { capacity }] of Object.entries(ticketTypes)) {
    sold[type] = tickets.filter(
      ({ data }) => data.ticketType === type && data.status !== 'cancelled',
    ).length;
    available[type] = capacity - sold[type];
  }
  return { available, sold };
}

function buildTicket({ user, type }, event, scenario, now) {
  const status = TICKET_STATUS[scenario] ?? 'active';
  // Biletul este cumparat inainte de eveniment si inainte de momentul rularii.
  const earliest = Math.min(now.getTime(), event.startsAt.toMillis());
  const createdAt = new Date(earliest - fakerRO.number.int({ min: 1, max: 14 }) * DAY_MS);
  const checkedIn = status === 'checked_in';

  return {
    event: {
      id: event.id,
      title: event.title,
      startsAt: event.startsAt,
      venueName: event.venue.name,
      posterUrl: null,
      organizerUid: event.organizer.uid,
    },
    user: { uid: user.id, displayName: user.data.displayName, email: user.data.email },
    ticketType: type,
    ticketLabel: event.ticketTypes[type].label,
    pricePaid: event.ticketTypes[type].price,
    status,
    // Nu din Faker: sablonul lui este public, deci tokenul ar putea fi ghicit.
    qrToken: randomBytes(16).toString('hex'),
    createdAt: Timestamp.fromDate(createdAt),
    cancelledAt: status === 'cancelled' ? Timestamp.fromDate(now) : null,
    checkedInAt: checkedIn ? event.startsAt : null,
    checkedInBy: checkedIn ? event.organizer.uid : null,
  };
}

function buildEventBase(number, scenario, now) {
  const index = number - 1;
  const category = CATEGORIES[index % CATEGORIES.length];
  const title = category.titles[Math.floor(index / CATEGORIES.length)];
  const organizer = ORGANIZERS[index % ORGANIZERS.length];

  const days = fakerRO.number.int({ min: 3, max: 120 });
  const start = daysAfter(now, scenario === 'past' ? -days : days);
  start.setHours(fakerRO.number.int({ min: 9, max: 19 }), 0, 0, 0);
  const durationHours = fakerRO.number.int({ min: 2, max: 5 });

  return {
    title,
    titleLower: title.toLocaleLowerCase('ro'),
    description: `${title}: ${category.description.toLocaleLowerCase('ro')}. Locurile sunt limitate, rezervă din timp.`,
    category: { id: category.id, name: category.name, color: category.color },
    venue: { ...fakerRO.helpers.arrayElement(VENUES) },
    startsAt: Timestamp.fromDate(start),
    endsAt: Timestamp.fromMillis(start.getTime() + durationHours * HOUR_MS),
    organizer: { uid: organizer.id, displayName: organizer.displayName },
    status: ['draft', 'cancelled'].includes(scenario) ? scenario : 'published',
    poster: null,
    ticketTypes: buildTicketTypes(scenario),
  };
}

export function buildSeedData(now = new Date()) {
  fakerRO.seed(2027); // acelasi sablon: aceleasi alegeri la fiecare rulare

  const { organizers, participants } = buildUsers(now);
  const categoryCreatedAt = Timestamp.fromDate(daysAfter(now, -ACCOUNT_AGE_DAYS));
  const events = [];
  const tickets = [];

  for (let number = 1; number <= EVENT_COUNT; number += 1) {
    const id = `seed-event-${pad(number, 2)}`;
    const scenario = getScenario(number);
    const base = buildEventBase(number, scenario, now);
    const eventTickets = chooseBuyers(scenario, base.ticketTypes, participants).map(
      (buyer, index) => ({
        id: `seed-ticket-${pad(tickets.length + index + 1, 3)}`,
        data: buildTicket(buyer, { id, ...base }, scenario, now),
      }),
    );
    const seats = countSeats(base.ticketTypes, eventTickets);
    const earliest = new Date(Math.min(now.getTime(), base.startsAt.toMillis()));
    const createdAt = Timestamp.fromDate(daysAfter(earliest, -EVENT_LEAD_DAYS));

    tickets.push(...eventTickets);
    events.push({
      id,
      data: {
        ...base,
        seats,
        totalAvailable: sum(Object.values(seats.available)),
        minPrice: Math.min(...Object.values(base.ticketTypes).map(({ price }) => price)),
        checkedInCount: eventTickets.filter(({ data }) => data.status === 'checked_in').length,
        waitlistCount: 0,
        createdAt,
        updatedAt: createdAt,
      },
    });
  }

  const categories = CATEGORIES.map(({ id, name, description, color }) => ({
    id,
    data: {
      name,
      nameLower: name.toLocaleLowerCase('ro'),
      description,
      color,
      eventCount: events.filter(({ data }) => data.category.id === id).length,
      createdAt: categoryCreatedAt,
      updatedAt: categoryCreatedAt,
    },
  }));

  return { categories, users: [...organizers, ...participants], events, tickets };
}
