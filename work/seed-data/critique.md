---
task: seed-data
artifact: critique
round: 1
plan_version: 1
verdict: changes-requested   # approved | changes-requested
---

# Plan critique: seed-data, round 1

## Checklist

| Check | Result | Notes |
| --- | --- | --- |
| Every requirement in `scope.md` is covered | fail | R2, R6: structura documentelor nu este definita complet (C1); R5: vezi C2 |
| One logical increment; existing behavior keeps working | pass | codul API nu se modifica |
| Within the increment budget (files, lines, dependencies) | pass | estimarea mea: 250-290 de linii, 4 fisiere de cod; Faker este devDependency; marja este mica |
| Testable: essential tests mapped to requirements, commands given | pass | T1-T4 acopera R1-R5; scrierea si R6 se verifica manual |
| Concise: under about 200 lines, snippets only for critical parts | pass | un singur snippet, util |
| Follows `docs/standards/` (rule IDs) | pass | DATA-2, DATA-3, DATA-6, TEST-4; `eslint .` include si `api/scripts/` |
| Consistent with `docs/ARCHITECTURE.md` | pass | sectiunea modelului este goala, deciziile existente sunt D1-D5 |
| No over-engineering | pass | generatorul separat de scriere este justificat de teste |
| Placeholders recorded, with what removes them | pass | nu sunt |
| Snippets correct and secure | fail | `countSeats` este corect daca primeste doar biletele evenimentului; `faker.helpers` nu foloseste sablonul (C2); `qrToken` din `crypto` este corect |
| Risks identified | pass | lipseste efectul asupra `eventCount` (S1) |

## Required changes

| ID | Plan section | Problem | Required change |
| --- | --- | --- | --- |
| C1 | Interfaces and data | Planul trimite la "planul proiectului", care nu este in repository, si da doar numele campurilor de nivel intai. Lipsesc structura obiectelor `category`, `venue`, `organizer`, `ticketTypes`, `seats`, `event` si `user` din bilet si valorile pentru `status` si `role`. Sesiunea de development ar trebui sa le inventeze (`AGENTS.md`, regula 5), iar `read-api` si `tickets-api` depind de ele. Exemplu: `firestore.rules` verifica `draft`, dar planul nu spune ce status au evenimentele obisnuite si cele trecute, nici biletele nefolosite. | Adauga un tabel scurt cu campurile fiecarui obiect imbricat si cu toate valorile permise pentru `events.status`, `tickets.status` si `users.role`; precizeaza statusul evenimentelor 1-4 si 9-40 si al biletelor de la 9-40. |
| C2 | Step 1 | Sablonul se fixeaza pe `fakerRO`, dar participantii se aleg cu `faker.helpers.arrayElements`. Instantele au generatoare separate: verificat cu Faker 10, `faker` da alta lista, de alta lungime, dupa fiecare `fakerRO.seed(2027)`. Urmat literal, pasul schimba biletele la fiecare rulare si lasa in Firestore bilete vechi, contrar R5. T1 ar semnala problema, dar instructiunea este gresita. | Foloseste `fakerRO` peste tot si spune explicit ca totul, in afara de `qrToken` si de datele relative la `now`, vine din aceasta instanta. Precizeaza si formatul ID-urilor de bilete. |

## Suggestions

- S1 (Risks): o rulare noua reseteaza si `eventCount` al categoriilor `seed-*`, deci nu mai numara evenimentele create din aplicatie. Se noteaza impreuna cu resetarea locurilor. `docs/KNOWN_ISSUES.md` este scris de task-doc-updates, deci in development nota sta in `dev-log.md`.
- S2 (Step 4): stergerea este ireversibila. Comanda sa afiseze intai ID-urile exacte gasite si sa se opreasca daca nu sunt cele 9 din scope; fara stergere dupa prefix.
- S3 (Tests): documentul creat separat pentru verificarea R5 ajunge in baza reala; planul sa ceara stergerea lui la final.
- S4 (Step 3): `firestore-connection` nu este inchis, iar task-doc-updates poate adauga si el decizii in `docs/ARCHITECTURE.md`; numerele D6-D10 se verifica la actualizarea branch-ului.
- S5 (Step 1): `createdAt` al biletelor sa fie inainte de `now` si de `startsAt`, ca datele sa fie credibile la demonstratie.

## Decision

changes-requested: ruleaza din nou task-planning pentru C1 si C2. Abordarea ramane buna; sunt completari ale planului, nu o reproiectare.
