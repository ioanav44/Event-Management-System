---
task: seed-data
artifact: dev-log
plan_version: 2
round: 2                 # +1 for each fix round after a review or a test report
status: done             # in-progress | done
---

# Development log: seed-data

## Increment 1: plan step "1. Generatorul"

- Commit: `6359f6d` Genereaza datele de test cu Faker
- Changes: `api/scripts/seedContent.js`: textele scrise de mana; `api/scripts/seedData.js`: `buildSeedData(now)`; `api/test/seedData.test.js`: T1-T4; `api/package.json`, `api/package-lock.json`: Faker, ca dependenta de dezvoltare
- Decisions: `e-mail`-urile sunt formate din ID, ca sa fie unice; T1 compara ID-urile pentru doua zile diferite (sugestia S2)
- Tests: T1 numar si ID-uri stabile; T2 modelul; T3 coerenta; T4 cazurile din demonstratie
- Review focus: numarul de alegeri Faker nu depinde de `now`; locurile se calculeaza din bilete
- Deviation from the plan: codul are circa 345 de linii fata de 260 estimate, peste limita orientativa de 300; 109 dintre ele sunt texte (`seedContent.js`). Nu s-a impartit, pentru ca textele nu au sens fara generator

## Increment 2: plan step "2. Scrierea"

- Commit: `500448a` Adauga scriptul de seed
- Changes: `api/scripts/seed.js`: scrie totul intr-un singur batch; `api/package.json`: scriptul `seed`
- Decisions: none
- Tests: fara test automat, scrie in baza reala; vezi increment 4
- Review focus: scrie doar ID-uri `seed-*`
- Deviation from the plan: none

## Increment 3: plan step "3. Modelul in documentatie"

- Commit: `80669ce` Documenteaza modelul de date
- Changes: `docs/ARCHITECTURE.md`: colectiile, deciziile D6-D10, `npm run seed`
- Decisions: none
- Tests: none
- Review focus: documentatia corespunde cu `seedData.js`
- Deviation from the plan: none

## Increment 4: plan step "4. Baza de date"

- Commit: none, fara modificari in repository
- Changes: sterse `users/demo-organizer`; `categories/concerte`, `conferinte`, `sport`, `teatru`; `events/demo-concert-rock`, `demo-conferinta-web`, `demo-semimaraton`, `demo-teatru`
- Decisions: stergerea a folosit lista exacta, dupa verificarea ca documentele existau si nu fusesera modificate
- Tests: `npm run seed` rulat de doua ori; dupa a doua rulare: 6 categorii, 12 utilizatori, 40 de evenimente, 101 bilete, fara alte documente
- Review focus: none
- Deviation from the plan: none

## Increment 5: "round 2: F1, F2"

- Commit: `92dfc46` Corecteaza datele si numele generate
- Changes: `api/scripts/seedData.js`: `createdAt` pentru conturi, categorii si evenimente; numele fara titluri; `api/test/seedData.test.js`: test pentru ordinea in timp
- Decisions: un singur commit, ambele corecteaza aceleasi date generate
- Tests: test nou: cont, eveniment, bilet, inceputul evenimentului, in aceasta ordine
- Review focus: numarul biletelor a ramas 101, deci nu raman documente vechi in baza
- Deviation from the plan: none

Dupa corectie, `npm run seed` a fost rulat din nou. Un document creat separat a ramas neatins (R5) si a fost sters dupa verificare.

## Commands

| Command | Result |
| --- | --- |
| test: `npm --prefix api test` | 8 passed, 0 failed |
| lint: `npm --prefix api run lint` | no problems |

## Notes for testing

- `npm --prefix api run seed` scrie in baza reala, dar numai documente `seed-*`.
- Limitare: o rulare noua reseteaza locurile si `eventCount`, dar pastreaza biletele si evenimentele create din aplicatie. Scriptul se ruleaza inainte de demonstratie, nu in timpul ei.
