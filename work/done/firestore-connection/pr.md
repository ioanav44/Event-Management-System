---
task: firestore-connection
artifact: pr
branch: firestore-connection
base: main
updated_commit: none     # HEAD after updating the branch from the base branch, if it was updated
pr: not created          # the pull request's address, once created
---

# Conecteaza API-ul la Firestore

## Summary

API-ul citeste din Cloud Firestore prin Admin SDK. Regulile din repository blocheaza orice scriere directa din browser.
API-ul are acum teste automate si lint.

## Changes

- Conexiunea se creeaza la prima folosire, deci API-ul porneste si fara cheie (`api/src/config/firebase.js`)
- `GET /api/health/db`: 200 cand baza raspunde, 503 fara detalii interne cand nu raspunde in 5 secunde
- Regulile Firestore: un utilizator logat poate citi un singur eveniment, daca nu este `draft` (`firestore.rules`)
- Teste `node:test` si ESLint (`api/test/`, `api/eslint.config.js`)

## How to test

```bash
npm --prefix api ci
npm --prefix api test
```

Cu cheia in `api/serviceAccountKey.json`, porneste API-ul si deschide `http://localhost:3000/api/health/db`.

## Quality gates

| Gate | Task file | Result |
| --- | --- | --- |
| Plan critique | `critique.md`, round 1 | approved |
| Code review | `review.md`, round 2 | approved |
| Tests | `test-report.md`, round 2 | pass |

## Tech debt

- TD-firestore-connection-1: regulile Firestore nu au inca teste automate in repository

## Follow-ups

- rules-tests: teste automate pentru reguli, pe emulator
