---
task: seed-data
artifact: review
round: 1
plan_version: 2
reviewed_commit: 516893b
verdict: approved   # approved | changes-requested
---

# Code review: seed-data, round 1

## Reviewed

- `git diff firestore-connection...516893b`: 12 files, +811 / -2 lines (cod, fara teste, lock, documente si `work/`: 4 fisiere, +345 / -1). Baza este `firestore-connection`, revizuit separat
- build: none; test: 7 passed, 0 failed; lint: no problems
- `buildSeedData()` rulat si in memorie; `npm run seed` nu a fost rulat si Firestore nu a fost accesat

## Increments

| Increment | Commit | Plan step or finding | Notes |
| --- | --- | --- | --- |
| 1 | `6359f6d` | 1. Generatorul | conforms, cu exceptia F1 si F2; campurile si cazurile corespund planului; doua rulari cu acelasi `now` difera doar prin `qrToken` |
| 2 | `500448a` | 2. Scrierea | conforms; un singur batch, doar ID-uri `seed-*`, conexiunea din `getDb()` (DATA-2) |
| 3 | `80669ce` | 3. Modelul in documentatie | conforms; colectiile si D6-D10 corespund codului |
| 4 | none | 4. Baza de date | neverificat aici: nu exista commit, iar baza nu a fost accesata; cele 101 bilete din `dev-log.md` corespund generatorului |

Marimea: 345 de linii fata de circa 300 este acceptabil. 109 sunt texte fara logica, fisierele sunt 4, iar impartirea ar da un increment care nu se poate testa singur.

## Findings

| ID | Severity | Location | Finding | Rule | Required change |
| --- | --- | --- | --- | --- | --- |
| F1 | minor | `api/scripts/seedData.js:31`, `:167` | `createdAt` este fix: evenimentele acum 30 de zile, utilizatorii acum 90. Evenimentele trecute 1, 3 si 4 apar create dupa ce au inceput, 7 bilete sunt mai vechi decat evenimentul lor, iar un bilet este mai vechi decat contul participantului. Criteriul R3 (locuri si contoare) este respectat | - | La evenimentele trecute, calculeaza `createdAt` din `startsAt` (cu peste 14 zile inainte), iar la utilizatori foloseste o data mai veche decat orice bilet (peste 135 de zile). Fara alegeri Faker noi, ca ID-urile biletelor sa ramana aceleasi |
| F2 | nit | `api/scripts/seedData.js:41` | `fullName()` adauga uneori un titlu: "Dl Vlad Chivu", "Dl Narcis Rus" | - | Formeaza numele din `firstName()` si `lastName()`. Schimbarea poate modifica numarul biletelor: daca scade, biletele `seed-ticket-*` in plus raman in baza si trebuie sterse |

## Previous findings

Prima runda: nu exista.

## Tech debt

- Every placeholder has a `TODO(<id>)` and a row in `tech-debt.md`: yes (nu exista placeholder-e)
- Accepted as debt in this review: F1, F2

## Decision

approved: continue with task-testing. Nu exista blocker sau major. Testarea verifica in Firestore increment 4 si R5: numarul documentelor dupa doua rulari si un document creat separat, care ramane neschimbat; `dev-log.md` nu mentioneaza aceasta ultima verificare, ceruta de plan.
