---
task: seed-data
artifact: scope
version: 1
status: confirmed        # draft | confirmed (only after the user confirms)
branch: seed-data
roadmap_item: seed-data
---

# Scope: Modelul de date si datele de test

## Goal

Baza de date contine evenimente realiste, dupa modelul din planul proiectului, pe care le pot afisa API-ul si aplicatia.

## Requirements

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| R1 | `npm run seed` genereaza date cu Faker | In Firestore exista 6 categorii, 40 de evenimente, 2 organizatori, 10 participanti si bilete |
| R2 | Documentele respecta modelul din plan | Un eveniment contine categoria copiata (`id`, `name`, `color`), locatia, `ticketTypes`, `seats`, `totalAvailable`, `minPrice` |
| R3 | Datele sunt coerente intre ele | Pentru fiecare tip de bilet, `available + sold = capacity`, iar `sold` este numarul biletelor active sau folosite; `eventCount` este numarul evenimentelor din categorie |
| R4 | Datele acopera cazurile din demonstratie | Exista evenimente gratuite, epuizate, `draft`, `cancelled` si trecute |
| R5 | Scriptul se poate rula din nou | A doua rulare nu dubleaza nimic si nu atinge documentele create din aplicatie |
| R6 | Modelul este descris in documentatie | `docs/ARCHITECTURE.md` contine colectiile si motivele deciziilor |

## Out of scope

- Conturile Firebase Authentication si rolurile din token (`auth-api`); utilizatorii sunt doar profiluri in `users`
- Lista de asteptare si posterele (bonus)
- Indexurile compuse (`read-api`)

## Options considered

| Option | Pros | Cons | Decision |
| --- | --- | --- | --- |
| Faker cu sablon fix (`faker.seed`) | Aceleasi date la fiecare rulare | Datele nu variaza | chosen |
| Faker complet aleator | Date mereu noi | Fiecare rulare ar adauga alte documente | rejected |
| Date scrise de mana | Texte mai bune | Greu de extins la 40 de evenimente | doar titlurile si locatiile |

Sources:

- https://fakerjs.dev/guide/usage.html
- https://firebase.google.com/docs/firestore/manage-data/transactions

## Constraints and assumptions

- Documentele de test au ID-uri fixe, cu prefixul `seed-`; la rulare revin la starea initiala, inclusiv locurile vandute.
- Baza contine 9 documente vechi, din prima varianta: `users/demo-organizer`, categoriile `concerte`, `conferinte`, `sport`, `teatru` si 4 evenimente `demo-*`. Au alt format si ar strica lista de evenimente; studentul a aprobat stergerea lor.
- Branch-ul porneste din `firestore-connection`, care nu este inca in `main`.

## Impact

- Code areas touched: `api/scripts/`, `api/test/`, `api/package.json`, `docs/ARCHITECTURE.md`
- Blast radius: medium; scrie in baza de date reala, dar numai documente `seed-*`
- Increment budget: fits; Faker este dependenta de dezvoltare

## Split and placeholders

Nimic: modelul si scriptul incap intr-un singur increment.

## Follow-ups

- None

## Open questions

- None
