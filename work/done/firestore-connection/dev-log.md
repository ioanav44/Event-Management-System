---
task: firestore-connection
artifact: dev-log
plan_version: 1
round: 2                 # +1 for each fix round after a review or a test report
status: done             # in-progress | done
---

# Development log: firestore-connection

## Increment 1: plan step "1. Teste si lint"

- Commit: `f383eb8` Adauga teste si lint pentru API
- Changes: `api/package.json`, `api/package-lock.json`: ESLint, scripturile `test` si `lint`, Node 22.13+; `api/eslint.config.js`: regulile; `api/test/health.test.js`: T1
- Decisions: `engines.node` este `>=22.13`, minimul cerut de ESLint 10 (sugestia S7)
- Tests: T1, `GET /api/health` raspunde 200
- Review focus: none
- Deviation from the plan: none

## Increment 2: plan step "2. Conexiunea"

- Commit: `3475ae6` Conecteaza API-ul la Firestore
- Changes: `api/src/config/firebase.js`: `getDb()`; `api/src/services/databaseService.js`: `pingDatabase()`; `api/src/config/env.js`, `api/.env.example`: calea catre cheie; `api/package.json`, `api/package-lock.json`: `firebase-admin` 14
- Decisions: none
- Tests: T1 rulat din nou
- Review focus: conexiunea se creeaza la prima folosire, nu la import
- Deviation from the plan: none

## Increment 3: plan step "3. Ruta de verificare"

- Commit: `e8f3109` Adauga ruta de verificare a bazei de date
- Changes: `api/src/routes/health.js`: `createHealthRouter()` si ruta `/db`; `api/src/app.js`: foloseste noua functie; `api/test/health.test.js`: T2, T3
- Decisions: testele incarca aplicatia cu `import()` dupa ce schimba calea cheii, ca sa nu foloseasca baza reala (sugestia S2)
- Tests: T2, fara cheie raspunsul este 503 si nu contine calea; T3, 200 cu o verificare falsa
- Review focus: raspunsul 503 nu expune cauza; testele nu ating baza reala
- Deviation from the plan: `api/src/app.js` lipsea din tabelul de fisiere al planului, desi pasul 3 il cerea (sugestia S1); fara impact

## Increment 4: plan step "4. Regulile Firestore"

- Commit: `fafb266` Adauga regulile Firestore
- Changes: `firestore.rules`: regulile; `firebase.json`: calea catre reguli
- Decisions: comentariul `TODO` pentru testele automate sta in `firestore.rules` (sugestia S5)
- Tests: fara teste automate, vezi `TD-firestore-connection-1`
- Review focus: conditia pentru `get` si refuzul implicit
- Deviation from the plan: none

## Increment 5: "round 2: F1"

- Commit: `865cad9` Izoleaza testele de NODE_ENV
- Changes: `api/test/health.test.js`: seteaza `NODE_ENV` inainte de incarcarea aplicatiei
- Decisions: none
- Tests: T1-T3, rulate si cu `NODE_ENV=production` in mediu
- Review focus: none
- Deviation from the plan: none

## Increment 6: "round 2: F2"

- Commit: `b88433d` Limiteaza durata verificarii bazei de date
- Changes: `api/src/services/databaseService.js`: verificarea se opreste dupa 5 secunde
- Decisions: limita este aplicata doar verificarii, nu tuturor cererilor Firestore
- Tests: fara test automat (ar dura 5 secunde); verificat manual cu Firestore inaccesibil, 503 dupa 5,03 s
- Review focus: cronometrul este oprit si cand verificarea reuseste
- Deviation from the plan: completare ceruta de F2

## Increment 7: "round 2: F3"

- Commit: `48f8a61` Corecteaza mesajul pentru baza indisponibila
- Changes: `api/src/routes/health.js`, `api/test/health.test.js`: mesajul are diacritice
- Decisions: mesajele mai vechi se schimba in `read-api`, odata cu formatul erorilor
- Tests: T2, actualizat cu noul mesaj
- Review focus: none
- Deviation from the plan: none

## Commands

| Command | Result |
| --- | --- |
| test: `npm --prefix api test` | 3 passed, 0 failed |
| lint: `npm --prefix api run lint` | no problems |

## Notes for testing

- Cu cheia reala in `api/serviceAccountKey.json`, `GET /api/health/db` raspunde 200.
- In Rules Playground, dupa publicarea regulilor: `get` anonim refuzat; `get` logat pe un eveniment `draft` refuzat; `get` logat pe un eveniment `published` permis; orice scriere refuzata.
- Codul vechi de seed este in `git stash`, pentru `seed-data`.
- Pentru Firestore inaccesibil: porneste API-ul cu `FIRESTORE_EMULATOR_HOST=localhost:9`.
