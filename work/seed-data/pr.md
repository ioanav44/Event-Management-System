---
task: seed-data
artifact: pr
branch: seed-data
base: main
updated_commit: 5f2373c  # HEAD after updating the branch from the base branch, if it was updated
pr: not created          # the pull request's address, once created
---

# Adauga modelul de date si datele de test

## Summary

`npm run seed` umple Firestore cu date realiste: 6 categorii, 12 utilizatori, 40 de evenimente si biletele lor.
Se uneste dupa pull request-urile `firestore-connection` si `vue-app`, pe care le contine.

## Changes

- Scriptul de seed, cu Faker si sablon fix: aceleasi date la fiecare rulare (`api/scripts/`)
- Locurile vandute si numarul de evenimente din categorie sunt calculate din datele generate
- Modelul de date si deciziile D6-D10, in `docs/ARCHITECTURE.md`

## How to test

```bash
npm --prefix api ci
npm --prefix api test
npm --prefix api run seed
```

Ultima comanda scrie in Firestore si cere `api/.env` si cheia contului de serviciu. Documentele apar in Firebase Console, cu ID-uri `seed-`.

## Quality gates

| Gate | Task file | Result |
| --- | --- | --- |
| Plan critique | `critique.md` | approved |
| Code review | `review.md` | approved |
| Tests | `test-report.md`, round 1 | pass |

## Tech debt

- None

## Follow-ups

- None
