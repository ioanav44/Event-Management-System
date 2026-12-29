---
task: firestore-connection
artifact: test-report
round: 2
tested_commit: 098ff3d
verdict: pass            # pass | fail
---

# Test report: firestore-connection, round 2

## Environment

- Node 24.24.0, Windows 11, Firestore real (doar citire) si emulatorul Firestore 1.22.0 (firebase-tools 15.40, Java 23)

## Automated tests

- Clean install and test command: 3 passed, 0 failed, 0 skipped; lint: no problems

| Plan test | Exists | Result |
| --- | --- | --- |
| T1 | yes | pass |
| T2 | yes | pass |
| T3 | yes | pass |

## Acceptance criteria

| Requirement | Verified by | Result |
| --- | --- | --- |
| R1 | T3, E1 | pass |
| R2 | T1, T2, E2, E3, E9 | pass |
| R3 | E5, E6, E7 | pass |
| R4 | testele si lint-ul de mai sus | pass |
| R5 | E8 | pass |

## Exploratory checks

| ID | Action | Expected | Actual | Result |
| --- | --- | --- | --- | --- |
| E1 | `GET /api/health/db`, cu cheia reala | 200 | 200 | pass |
| E2 | `GET /api/health`, fara cheie | 200 | 200 | pass |
| E3 | `GET /api/health/db`, fara cheie | 503, fara detalii | 503, mesaj general | pass |
| E4 | `GET /api/nimic` | 404 | 404 | pass |
| E5 | Reguli, emulator: `get` logat pe `published` si `cancelled` | 200 | 200 | pass |
| E6 | Reguli, emulator: `get` anonim; logat: `get` pe `draft`, `list`, `create`, `update`, `delete` pe `events`; `get`, `create` pe `tickets` | 403 | 403 la toate 8 | pass |
| E7 | Baza reala, dupa publicarea regulilor (runda 1; regulile nu s-au schimbat): citire, listare si scriere anonime | 403 | 403 la toate 3 | pass |
| E8 | `git check-ignore api/.env api/serviceAccountKey.json` | ambele cai | ambele cai | pass |
| E9 | `GET /api/health/db`, cu Firestore inaccesibil (F2) | 503 in circa 5 s | 503 dupa 5,02 s | pass |

## Failures

| ID | Description | Steps to reproduce | Severity |
| --- | --- | --- | --- |
| None | | | |

## Known issues to record

| Description | Severity |
| --- | --- |
| None | |

## Decision

pass: continue with task-gitops. Emulatorul functioneaza si cu Java 23 prin firebase-tools 15, deci `rules-tests` nu trebuie sa astepte Java 25.
