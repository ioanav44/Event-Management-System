---
task: firestore-connection
artifact: review
round: 1
plan_version: 1
reviewed_commit: 9baee24
verdict: approved   # approved | changes-requested
---

# Code review: firestore-connection, round 1

## Reviewed

- `git diff origin/main...9baee24`: 17 files, +2933 / -19 lines (cod si configurare, fara teste, lock si `work/`: 10 fisiere, +108 / -12)
- build: none; test: 3 passed, 0 failed; lint: no problems

## Increments

| Increment | Commit | Plan step or finding | Notes |
| --- | --- | --- | --- |
| 1 | `f383eb8` | 1. Teste si lint | conforms; `engines.node` `>=22.13` este justificat (S7) |
| 2 | `3475ae6` | 2. Conexiunea | conforms; cheia se citeste la prima folosire, nu la import; vezi F2 |
| 3 | `e8f3109` | 3. Ruta de verificare | conforms; raspunsul 503 nu expune cauza, testele folosesc o cheie inexistenta; deviatia pentru `app.js` este justificata; vezi F1, F3 |
| 4 | `fafb266` | 4. Regulile Firestore | conforms; verificate doar prin citire: fara scriere, `get` doar logat si fara `draft`, `list` refuzat |

## Findings

| ID | Severity | Location | Finding | Rule | Required change |
| --- | --- | --- | --- | --- | --- |
| F1 | minor | `api/test/health.test.js:38` | T2 depinde de `NODE_ENV` din mediu sau din `api/.env`: cu `NODE_ENV=production` pica, pentru ca `errorHandler` trimite mesajul generic (reprodus) | TEST-4 | Seteaza `process.env.NODE_ENV = 'test'` langa `FIREBASE_SERVICE_ACCOUNT_PATH`, inainte de `import()` |
| F2 | minor | `api/src/services/databaseService.js:5` | Cu o cheie valida ca format, dar Firestore inaccesibil, esecul vine dupa circa 43 s (masurat cu o cheie falsa si un port local inchis); ruta raspunde 503 abia atunci. Criteriul R2 cere doar cheia lipsa | - | Limiteaza durata verificarii la cateva secunde sau noteaza limitarea in `docs/KNOWN_ISSUES.md` |
| F3 | nit | `api/src/routes/health.js:25` | Mesajul trimis clientului nu are diacritice; `AGENTS.md` le cere in textele afisate utilizatorilor. Mesajele mai vechi au aceeasi problema | - | `Baza de date nu este disponibilă`, si in test; se poate face odata cu formatul nou al erorilor, in `read-api` |

## Previous findings

None: prima runda.

## Tech debt

- Every placeholder has a `TODO(<id>)` and a row in `tech-debt.md`: yes (`TD-firestore-connection-1`)
- Accepted as debt in this review: F1, F2, F3

## Decision

approved: nu exista blockers sau majors; continua cu task-testing. Ramane de verificat acolo: raspunsul 200 cu cheia reala (R1) si regulile in Rules Playground (R3).
