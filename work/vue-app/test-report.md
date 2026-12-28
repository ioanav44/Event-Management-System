---
task: vue-app
artifact: test-report
round: 1
tested_commit: e39b6eb
verdict: pass            # pass | fail
---

# Test report: vue-app, round 1

## Environment

- Node 24.24.0, Windows 11, Chrome (headless), API-ul local; fara Firestore pe acest branch

## Automated tests

- Clean install and test command: 8 passed, 0 failed, 0 skipped; lint si build: ok

| Plan test | Exists | Result |
| --- | --- | --- |
| T1 | yes | pass |
| T2 | yes | pass |
| T3 | yes | pass |
| T4 | yes | pass |
| T5 | yes | pass |

## Acceptance criteria

| Requirement | Verified by | Result |
| --- | --- | --- |
| R1 | testele, lint-ul, build-ul, pornirea cu Vite | pass |
| R2 | T1, E7, E8, E9 | pass |
| R3 | T2, E5, E6 | pass |
| R4 | E1, E4 | pass |
| R5 | T3, T5, E2, E3 | pass |
| R6 | T4, E2, E3 | pass |

## Exploratory checks

| ID | Action | Expected | Actual | Result |
| --- | --- | --- | --- | --- |
| E1 | API oprit: `GET localhost:5173/api/health` | eroare 5xx | 502 | pass |
| E2 | API oprit: Acasa, apoi "Încearcă din nou" | mesaj in pagina si snackbar | ambele apar | pass |
| E3 | API repornit: "Încearcă din nou" | snackbar de succes, stare buna | ambele apar | pass |
| E4 | API pornit: `GET localhost:5173/api/health` | 200 | 200 | pass |
| E5 | `/nu-exista` | pagina 404 | pagina 404 | pass |
| E6 | Click "Înapoi la evenimente" | Acasa | Acasa | pass |
| E7 | 1280 px: Acasa | linkurile in bara de sus | conform | pass |
| E8 | 400 px: deschide meniul si alege "Evenimente" | meniul se deschide, apoi Acasa | conform | pass |
| E9 | 400 px: latimea paginii | fara derulare orizontala | conform | pass |
| E10 | Consola browserului, pe tot parcursul | fara exceptii JavaScript | niciuna | pass |

## Failures

| ID | Description | Steps to reproduce | Severity |
| --- | --- | --- | --- |
| None | | | |

## Known issues to record

| Description | Severity |
| --- | --- |
| None in afara de F1 si F2, acceptate ca datorii in `review.md` | |

## Decision

pass: continue with task-gitops.
