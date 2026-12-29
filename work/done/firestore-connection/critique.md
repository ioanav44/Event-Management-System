---
task: firestore-connection
artifact: critique
round: 1
plan_version: 1
verdict: approved   # approved | changes-requested
---

# Plan critique: firestore-connection, round 1

## Checklist

| Check | Result | Notes |
| --- | --- | --- |
| Every requirement in `scope.md` is covered | pass | R1: pasii 2-3, T3 si verificare manuala; R2: T1, T2; R3: pasul 4; R4: pasul 1; R5: `git check-ignore` afiseaza deja ambele cai |
| One logical increment; existing behavior keeps working | pass | `GET /api/health` ramane neschimbat si este acoperit de T1 |
| Within the increment budget (files, lines, dependencies) | pass | Estimare proprie: circa 105 linii, o dependenta de productie, 10 fisiere fara teste si lock, cu `app.js` inclus; exact la limita (vezi S1) |
| Testable: essential tests mapped to requirements, commands given | pass | T1-T3 sunt esentiale; regulile se verifica manual, conform scope-ului |
| Concise: under about 200 lines, snippets only for critical parts | pass | 146 de linii, 3 fragmente scurte |
| Follows `docs/standards/` (rule IDs) | pass | DATA-1, DATA-2, DATA-6, API-7, SEC-4, SEC-6, TEST-1..4. 503 nu apare in API-3, dar este cerut de R2 (vezi S6) |
| Consistent with `docs/ARCHITECTURE.md` | pass | Respecta D2, D4 si formatul actual al erorilor, D5 |
| No over-engineering | pass | Parametrul `checkDatabase` este folosit de T3; serviciul este cerut de DATA-1 |
| Placeholders recorded, with what removes them | pass | Testele regulilor: `rules-tests`; lipseste locul comentariului `TODO` (vezi S5) |
| Snippets correct and secure | pass | Importurile modulare exista in `firebase-admin` 14.7.0; `throw` din `catch` trece de regulile recomandate ESLint 10. In reguli, un document inexistent sau fara `status` este refuzat |
| Risks identified | pass | Lipseste cazul Firestore inaccesibil (vezi S4) |

## Required changes

None.

## Suggestions

- S1 (Files): `api/src/app.js` lipseste din tabel, desi pasul 3 il modifica. Pasul este clar, deci nu blocheaza; `task-development` il noteaza in `dev-log.md`. Bugetul nu mai permite alt fisier de productie.
- S2 (pasul 3, teste): importurile statice se executa inaintea codului din fisierul de test. Variabila `FIREBASE_SERVICE_ACCOUNT_PATH` se seteaza prima, apoi `app.js` si `health.js` se incarca amandoua cu `await import()`; altfel T2 poate folosi cheia reala (DATA-6).
- S3 (Context): `api/scripts/` si `firebase.js` sunt untracked, deci stash-ul cere `git stash -u`; `git stash` simplu le lasa in working tree.
- S4 (Risks): cu o cheie valida, dar fara retea, clientul Firestore reincearca, deci 503 poate veni tarziu. R2 cere doar cazul cheii lipsa; limitarea se poate nota in `tech-debt.md`.
- S5 (Placeholders): comentariul `TODO(TD-firestore-connection-1)` cerut de `AGENTS.md` se poate pune in `firestore.rules`.
- S6 (pasul 3): eroarea se logheaza de doua ori, in ruta si in `errorHandler`; este acceptabil, pentru ca prima intrare contine cauza. Studentul poate adauga 503 in API-3, fiindca standardele sunt scrise doar de oameni.
- S7 (pasul 1): ESLint 10 cere Node `^22.13.0` sau `>=24`, deci `engines.node` este mai exact ca `>=22.13`.
- S8 (Tests, R3): cazurile din Rules Playground se pot fixa: `get` anonim refuzat, `get` autentificat pe `draft` refuzat si pe `published` permis, `list` refuzat, scriere refuzata.

## Decision

approved: dezvoltarea poate incepe. Sugestiile se pot aplica in `task-development`, fara o noua versiune a planului.
