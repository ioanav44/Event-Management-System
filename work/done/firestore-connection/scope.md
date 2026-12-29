---
task: firestore-connection
artifact: scope
version: 1
status: confirmed        # draft | confirmed (only after the user confirms)
branch: firestore-connection
roadmap_item: firestore-connection
---

# Scope: Conexiunea API-ului la Firestore

## Goal

API-ul citeste din Cloud Firestore prin Admin SDK, iar browserul nu poate scrie direct in baza de date.

## Requirements

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| R1 | Un singur modul initializeaza Admin SDK si exporta conexiunea | Cand API-ul ruleaza cu o cheie valida, `GET /api/health/db` raspunde 200 |
| R2 | O problema la baza de date nu opreste restul API-ului | Cand cheia lipseste, `GET /api/health` raspunde 200, iar `/api/health/db` raspunde 503, fara detalii interne |
| R3 | Regulile Firestore sunt in repository | Browserul nu poate scrie nicaieri; un utilizator logat poate citi (`get`) doar un eveniment care nu este `draft` |
| R4 | API-ul are teste si lint | `npm test` si `npm run lint` ruleaza fara erori si fara acces la baza reala |
| R5 | Cheia si `.env` raman in afara Git | `git check-ignore` confirma ambele fisiere |

## Out of scope

- Modelul de date si datele de test (`seed-data`)
- Rutele pentru evenimente si noul format al erorilor (`read-api`)
- Indexurile compuse, adaugate odata cu interogarile care le folosesc (`read-api`)

## Options considered

| Option | Pros | Cons | Decision |
| --- | --- | --- | --- |
| Admin SDK in API | Cerut de proiect; cheia ramane pe server | Ignora regulile, deci API-ul verifica drepturile | chosen |
| SDK-ul client in browser | Mai putin cod | Scriere directa din frontend, penalizata cu 25 de puncte | rejected |
| Teste cu un `db` fals | Rapide, fara instalari | Nu verifica regulile | chosen pentru API |
| Teste pe emulator | Verifica si regulile | Cere Java 25+; local este Java 23 | amanat |

Sources:

- https://firebase.google.com/docs/admin/setup
- https://firebase.google.com/docs/emulator-suite/install_and_configure

## Constraints and assumptions

- Node local este 24.24 (prin nvm). Varianta locala foloseste `firebase-admin` 13.10; planul decide trecerea la 14, care cere Node 22+.
- Exista o prima varianta locala a conexiunii, scrisa inainte de flux; planul o preia si o corecteaza.
  Este necomisa; `task-development` cere un working tree curat, deci atunci se pune in `git stash`.
- Regulile se publica din Firebase Console, de catre student.

## Impact

- Code areas touched: `api/src/config/`, `api/src/routes/health.js`, `api/package.json`, `api/test/`, `firestore.rules`, `firebase.json`
- Blast radius: low; se adauga o singura ruta noua
- Increment budget: fits (o dependenta de productie: `firebase-admin`)

## Split and placeholders

Regulile sunt verificate manual in Rules Playground pana cand emulatorul poate fi folosit.

## Follow-ups

- rules-tests: teste automate pentru reguli, pe emulator

## Open questions

- None
