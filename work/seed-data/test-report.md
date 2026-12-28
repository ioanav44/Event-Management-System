---
task: seed-data
artifact: test-report
round: 1
tested_commit: 5b701f3
verdict: pass            # pass | fail
---

# Test report: seed-data, round 1

## Environment

- Node 24.24.0, Windows 11, Firestore real

## Automated tests

- Clean install and test command: 8 passed, 0 failed, 0 skipped; lint: no problems

| Plan test | Exists | Result |
| --- | --- | --- |
| T1 | yes | pass |
| T2 | yes | pass |
| T3 | yes | pass |
| T4 | yes | pass |

## Acceptance criteria

| Requirement | Verified by | Result |
| --- | --- | --- |
| R1 | T1, E1 | pass |
| R2 | T2 | pass |
| R3 | T3, E2 | pass |
| R4 | T4 | pass |
| R5 | T1, E1, E3 | pass |
| R6 | `docs/ARCHITECTURE.md`, citit in code review | pass |

## Exploratory checks

| ID | Action | Expected | Actual | Result |
| --- | --- | --- | --- | --- |
| E1 | `npm run seed` rulat din nou, apoi numararea documentelor | 6 categorii, 12 utilizatori, 40 de evenimente, bilete | aceleasi numere, 101 bilete, fara alte documente | pass |
| E2 | Locurile din Firestore comparate cu biletele din Firestore | nicio nepotrivire | niciuna | pass |
| E3 | Un document creat separat, apoi `npm run seed` | ramane neschimbat | neschimbat; sters dupa verificare | pass |

## Failures

| ID | Description | Steps to reproduce | Severity |
| --- | --- | --- | --- |
| None | | | |

## Known issues to record

| Description | Severity |
| --- | --- |
| `npm run seed` reseteaza locurile si `eventCount`, dar pastreaza biletele si evenimentele create din aplicatie; se ruleaza inainte de demonstratie | minor |

## Decision

pass: continue with task-gitops.
