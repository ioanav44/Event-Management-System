---
task: seed-data
artifact: plan
version: 1               # +1 for every revision
scope_version: 1
answers_critique_round: 0   # the critique round this version answers; 0 for the first version
---

# Plan: Modelul de date si datele de test

## Summary

O functie pura genereaza toate documentele in memorie, iar un script scurt le scrie intr-un singur batch.
Asa, coerenta datelor se testeaza fara Firestore. Documentele au ID-uri fixe `seed-*`, deci o rulare noua le rescrie.

## Context

- `api/src/config/firebase.js`: `getDb()`, refolosit de script (DATA-2).
- `docs/ARCHITECTURE.md`: sectiunea "Modelul de date (Firestore)" este goala.
- In `git stash` exista un script vechi, cu alt model; nu se refoloseste.

## Files

| # | File | Action | Purpose |
| --- | --- | --- | --- |
| 1 | `api/package.json`, `api/package-lock.json` | modify | `@faker-js/faker` (dev), scriptul `seed` |
| 2 | `api/scripts/seedContent.js` | create | categoriile, titlurile si locatiile scrise de mana |
| 3 | `api/scripts/seedData.js` | create | `buildSeedData(now)`, fara acces la baza de date |
| 4 | `api/scripts/seed.js` | create | scrie documentele |
| 5 | `api/test/seedData.test.js` | create | T1-T4 |
| 6 | `docs/ARCHITECTURE.md` | modify | modelul de date (cerut de R6) |

## Steps

### Step 1. Generatorul

Instaleaza `@faker-js/faker@10` ca devDependency. `seedContent.js` exporta `CATEGORIES` (6: `id`, `name`, `description`,
`color`, 7 titluri fiecare) si `VENUES` (locatii din Bucuresti, Cluj-Napoca si Iasi, pentru filtrul de oras).

`buildSeedData(now = new Date())` intoarce `{ categories, users, events, tickets }`, fiecare o lista de `{ id, data }`.
La inceput apeleaza `fakerRO.seed(2027)`. Datele calendaristice sunt relative la `now`, ca la prezentare sa existe
mereu evenimente viitoare. Evenimentul `i` primeste categoria `i % 6`; cazurile speciale au pozitii fixe:

| Caz | Evenimente | Regula |
| --- | --- | --- |
| trecute | 1-4 | `startsAt` inainte de `now`; biletele sunt `checked_in` |
| `draft` | 5-6 | fara bilete |
| `cancelled` | 7-8 | biletele sunt `cancelled`, deci `sold` este 0 |
| epuizate | 9-11 | capacitate 3 + 2, cu 5 bilete |
| gratuite | 12-15 | un singur tip, `general`, cu pretul 0 |
| obisnuite | 16-40 | tipurile `student` si `standard` |

Locurile se calculeaza din biletele generate, nu separat, deci nu se pot contrazice (R3):

```javascript
function countSeats(ticketTypes, tickets) {
  const available = {};
  const sold = {};
  for (const [type, { capacity }] of Object.entries(ticketTypes)) {
    sold[type] = tickets.filter((t) => t.ticketType === type && t.status !== 'cancelled').length;
    available[type] = capacity - sold[type];
  }
  return { available, sold };
}
```

Un participant are cel mult un bilet la un eveniment: participantii se aleg cu `faker.helpers.arrayElements`.
`totalAvailable`, `minPrice`, `checkedInCount` si `eventCount` se calculeaza la fel, din datele generate.
E-mailurile folosesc domeniul `example.com`. `qrToken` vine din `crypto.randomBytes(16)`, nu din Faker: sablonul fix este
public in repository, deci un token generat cu el ar putea fi ghicit. Adauga T1-T4.

### Step 2. Scrierea

`seed.js` pune toate documentele intr-un singur `db.batch()`, cu `set`, ca scrierea sa reuseasca sau sa esueze in intregime,
si afiseaza numarul de documente din fiecare colectie. Scriptul npm: `"seed": "node scripts/seed.js"`.

### Step 3. Modelul in documentatie

In `docs/ARCHITECTURE.md`: tabelul colectiilor (`categories`, `events`, `tickets`, `events/{id}/waitlist`, `users`) si
deciziile D6-D10, fiecare cu alegerea, motivul si alternativa: categoria copiata, locatia incorporata, `seats` ca map,
`tickets` colectie separata, pretul platit pastrat pe bilet. Un paragraf descrie `npm run seed`.

### Step 4. Baza de date

Sterge cele 9 documente vechi, aprobate in scope, cu o comanda unica, fara cod in repository, apoi ruleaza `npm run seed` de doua ori.

## Interfaces and data

Modelul este cel din planul proiectului: `events` (`title`, `titleLower`, `description`, `category`, `venue`, `startsAt`, `endsAt`,
`organizer`, `status`, `poster`, `ticketTypes`, `seats`, `totalAvailable`, `minPrice`, `checkedInCount`, `waitlistCount`, `createdAt`,
`updatedAt`), `tickets` (`event`, `user`, `ticketType`, `ticketLabel`, `pricePaid`, `status`, `qrToken`, `createdAt`, `cancelledAt`,
`checkedInAt`, `checkedInBy`), `categories` (`name`, `nameLower`, `description`, `color`, `eventCount`, `createdAt`, `updatedAt`),
`users` (`displayName`, `email`, `role`, `createdAt`). `poster` este `null` pana la bonus.

## Tests

| ID | File | Checks | Requirement | New / existing |
| --- | --- | --- | --- | --- |
| T1 | `api/test/seedData.test.js` | 6 categorii, 40 de evenimente, 2 organizatori, 10 participanti; toate ID-urile incep cu `seed-` si sunt unice; aceleasi ID-uri la doua rulari | R1, R5 | new |
| T2 | `api/test/seedData.test.js` | un eveniment are campurile modelului si copia corecta a categoriei | R2 | new |
| T3 | `api/test/seedData.test.js` | locurile corespund capacitatii si biletelor; `eventCount` este corect; un singur bilet de persoana la un eveniment | R3 | new |
| T4 | `api/test/seedData.test.js` | exista evenimente gratuite, epuizate, `draft`, `cancelled` si trecute | R4 | new |

Existing: testele din `api/test/health.test.js`. Commands: `npm --prefix api test`, `npm --prefix api run lint`.
Verificari manuale: dupa doua rulari, numarul documentelor din Firestore este acelasi (R5), iar un document creat separat ramane neschimbat.

## Placeholders and tech debt

| Placeholder | Why | Removed by |
| --- | --- | --- |
| None | | |

## Size

- Production code: about 260 changed lines in 4 files; new runtime dependencies: none
- Increment budget: fits

## Risks

- Dupa ce aplicatia vinde bilete la evenimentele `seed-*`, o rulare noua reseteaza locurile, dar pastreaza acele bilete: se noteaza in `docs/KNOWN_ISSUES.md`, iar scriptul se ruleaza inainte de demonstratie, nu in timpul ei.
- Un batch mare: datele au sub 250 de documente.
