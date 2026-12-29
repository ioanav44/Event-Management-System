# Roadmap

Fiecare rand este un increment, dezvoltat ca task (vezi `AGENTS.md`). Coloana "Etapa" trimite la
etapele din cerinta proiectului. Status: planned sau done.

| # | Slug | Etapa | Increment | Status | Pull request |
| --- | --- | --- | --- | --- | --- |
| 1 | api-foundation | 1 | Express, middleware-uri, `.env`, logging, erori | done | inainte de flux |
| 2 | firestore-connection | 3 | Conexiunea la Firestore, reguli de securitate, teste si lint pentru API | done | branch `firestore-connection` |
| 3 | vue-app | 2 | Proiectul create-vue cu Router, Pinia, Vuetify, layout si proxy catre API | done | branch `vue-app` |
| 4 | seed-data | 5 | Modelul de date si datele de test cu Faker | done | branch `seed-data` |
| 5 | read-api | 4 | GET categorii si evenimente: filtre, sortare, paginare cu cursor, indexuri | planned | |
| 6 | read-pages | 4 | Lista si pagina evenimentului, componente reutilizabile, layout responsive | planned | |
| 7 | auth-api | 6 | Inregistrare, `requireAuth`, `requireRole`, scriptul `set-role` | planned | |
| 8 | auth-pages | 6 | Login, inregistrare, store `auth`, navigation guards | planned | |
| 9 | categories-write | 7 | Scriere categorii: validare Zod, 409, redenumire cu batch | planned | |
| 10 | events-write | 7 | Scriere si anulare evenimente | planned | |
| 11 | tickets-api | 7 | Rezervare si anulare bilet, in tranzactii | planned | |
| 12 | organizer-pages | 8 | Formulare si liste pentru categorii si evenimente | planned | |
| 13 | tickets-pages | 8 | Rezervare si "Biletele mele" | planned | |
| 14 | form-validation | 9 | Validari in formulare si erorile API pe campuri | planned | |
| 15 | bonus | 10 | Locuri live, sortare multipla, infinite scroll, QR, lista de asteptare, deploy; se imparte in task-uri | planned | |

## Folosirea unui coding agent

Proiectul este dezvoltat cu Claude Code. Randul 1 a fost facut inainte de adoptarea acestui flux,
la fel si o prima varianta locala pentru conexiunea Firestore si seed, care trece prin flux la
task-urile 2 si 4.

## Follow-ups

| Slug | Descriere | Gasit in |
| --- | --- | --- |
| rules-tests | Teste automate pentru regulile Firestore, pe emulator | firestore-connection |
