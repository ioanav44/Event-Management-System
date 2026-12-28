---
task: vue-app
artifact: review
round: 1
plan_version: 2
reviewed_commit: ab7dbe9
verdict: approved   # approved | changes-requested
---

# Code review: vue-app, round 1

## Reviewed

- `git diff main...ab7dbe9`: 33 files, +6165 / -5 lines (din care 5289 in `web/package-lock.json`)
- build: ok; test: 8 passed, 0 failed; lint: no problems, fara fisiere modificate de `--fix`
- `api/` nu are inca scripturile `test` si `lint` (vin cu `firestore-connection`, conform `AGENTS.md`); API-ul nu este modificat aici

## Increments

| Increment | Commit | Plan step or finding | Notes |
| --- | --- | --- | --- |
| 1 | `7370676` | 1. Scheletul | conforms |
| 2 | `353da11` | 2. Vuetify si layout-ul | conforms; inlocuirea `matchMedia` in T1 este justificata |
| 3 | `f4502a2` | 3. Rutele | see F1 |
| 4 | `475d93b` | 4. Mesajele globale | see F2; inlocuirea `visualViewport` este prevazuta in plan |
| 5 | `87dcf57` | 5. Proxy-ul si starea API-ului | conforms; in sursa Vite instalata, proxy-ul raspunde 502 cand API-ul este oprit, deci `response.ok` este verificarea corecta |

## Findings

| ID | Severity | Location | Finding | Rule | Required change |
| --- | --- | --- | --- | --- | --- |
| F1 | minor | `web/src/views/EventsListView.vue:23` | Clasa `text-h4` nu exista in Vuetify 4 (lipseste din `vuetify.css` si din build), deci titlul ramane cu stilul implicit | | Inlocuieste cu o clasa din Vuetify 4, de exemplu `text-headline-large` |
| F2 | minor | `web/src/App.vue:16`, `web/src/stores/ui.js:10` | `v-snackbar` reporneste cronometrul doar cand se schimba `visible` sau `timeout`. Un `notify()` trimis cat timp alt mesaj este vizibil preia timpul ramas si poate disparea aproape imediat, de exemplu la doua apasari pe "Încearcă din nou" | | Reporneste afisarea la fiecare mesaj, de exemplu cu un `id` crescator in store, folosit ca `:key` pe `v-snackbar` |

## Previous findings

Prima runda.

## Tech debt

- Every placeholder has a `TODO(<id>)` and a row in `tech-debt.md`: yes
- Accepted as debt in this review: F1, F2

## Decision

approved: continue with task-testing. F1 si F2 nu blocheaza cerintele; F2 trebuie rezolvat inainte ca alte pagini sa foloseasca `notify()`.
