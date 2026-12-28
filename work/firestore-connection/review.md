---
task: firestore-connection
artifact: review
round: 2
plan_version: 1
reviewed_commit: 2afef38
verdict: approved   # approved | changes-requested
---

# Code review: firestore-connection, round 2

## Reviewed

- `git diff main...2afef38`: 19 files, +3084 / -19 lines (cod si configurare, fara teste, lock si `work/`: 10 fisiere, +123 / -12)
- build: none; test: 3 passed, 0 failed; lint: no problems

## Increments

| Increment | Commit | Plan step or finding | Notes |
| --- | --- | --- | --- |
| 1-4 | `f383eb8` - `fafb266` | 1-4 | conforms, verificate in runda 1; neschimbate in afara de F1-F3 |
| 5 | `865cad9` | round 2: F1 | conforms |
| 6 | `b88433d` | round 2: F2 | conforms; cronometrul este oprit in `finally`, deci si la succes si cand lipseste cheia; lipsa testului automat este justificata |
| 7 | `48f8a61` | round 2: F3 | conforms |

## Findings

| ID | Severity | Location | Finding | Rule | Required change |
| --- | --- | --- | --- | --- | --- |
| F4 | nit | `work/firestore-connection/tech-debt.md:10` | Motivul "emulatorul cere Java 25" este depasit: `test-report.md` arata ca emulatorul merge cu Java 23 prin firebase-tools 15 | - | Corecteaza descrierea cand datoria ajunge in `docs/TECH_DEBT.md` |

## Previous findings

| ID | Status | Verification |
| --- | --- | --- |
| F1 | fixed (`865cad9`) | 3 passed si cu `NODE_ENV=production` in mediu |
| F2 | fixed (`b88433d`) | `pingDatabase()` cu o cheie falsa si un port local inchis esueaza dupa 5,01 s (inainte circa 43 s); in urmatoarele 60 s nu apare nicio eroare neprinsa |
| F3 | fixed (`48f8a61`) | Mesajul are diacritice in ruta si in T2; mesajele mai vechi raman pentru `read-api` |

## Tech debt

- Every placeholder has a `TODO(<id>)` and a row in `tech-debt.md`: yes (`TD-firestore-connection-1`)
- Accepted as debt in this review: F4; F1, F2 si F3, acceptate in runda 1, sunt rezolvate

## Decision

approved: continue with task-testing. `test-report.md` este din runda 1, inainte de corecturi; trebuie reluat, inclusiv raspunsul 200 cu cheia reala in limita de 5 s. Problema cunoscuta despre cele 43 s nu mai este valabila.
