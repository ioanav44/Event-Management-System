---
task: vue-app
artifact: pr
branch: vue-app
base: main
updated_commit: 7300add  # HEAD after updating the branch from the base branch, if it was updated
pr: not created          # the pull request's address, once created
---

# Creeaza aplicatia Vue

## Summary

Aplicatia Vue porneste, are meniu pentru laptop si telefon, pagina Acasa si pagina 404, si comunica cu API-ul prin proxy.
Se uneste dupa pull request-ul `firestore-connection`, pe care il contine.

## Changes

- Proiect create-vue in `web/`, cu Vue Router, Pinia, Vitest si ESLint
- Layout Vuetify: meniu in bara de sus sau, sub 840 px, intr-un buton (`web/src/components/AppNavigation.vue`)
- Mesaje globale, din store-ul `ui`
- Proxy `/api` catre Express si starea API-ului pe pagina Acasa, temporar

## How to test

```bash
npm --prefix web ci
npm --prefix web test
```

Porneste `npm --prefix api run dev` si `npm --prefix web run dev`, apoi deschide `http://localhost:5173` si `http://localhost:5173/nu-exista`.
Opreste API-ul si reincarca pagina: apare mesajul "Serverul nu răspunde".

## Quality gates

| Gate | Task file | Result |
| --- | --- | --- |
| Plan critique | `critique.md`, round 2 | approved |
| Code review | `review.md`, round 2 | approved |
| Tests | `test-report.md`, round 2 | pass |

## Tech debt

- TD-vue-app-1: pagina Acasa arata starea API-ului in locul listei de evenimente

## Follow-ups

- None
