---
task: vue-app
artifact: scope
version: 1
status: confirmed         # draft | confirmed (only after the user confirms)
branch: vue-app
roadmap_item: vue-app
---

# Scope: Proiectul Vue

## Goal

Aplicatia se deschide in browser, are meniu si pagini, si comunica prin proxy cu API-ul.

## Requirements

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| R1 | Proiect creat cu create-vue in `web/`, cu Vue Router, Pinia, Vitest si ESLint | `npm --prefix web run dev` porneste aplicatia; testele, lint-ul si build-ul trec |
| R2 | Layout cu Vuetify | Pe ecran lat meniul este in bara de sus; pe telefon se deschide dintr-un buton |
| R3 | Pagini: Acasa (evenimente) si 404 | O adresa necunoscuta afiseaza pagina 404, cu link spre Acasa |
| R4 | Proxy catre API | In dezvoltare, o cerere la `/api/health` din aplicatie ajunge la `http://localhost:3000` |
| R5 | Mesaje globale, din store-ul Pinia `ui` | `notify(mesaj, tip)` afiseaza un snackbar |
| R6 | Starea API-ului pe pagina Acasa, temporar | Daca API-ul este oprit, pagina afiseaza un mesaj, nu o eroare |

## Out of scope

- Lista de evenimente si clientul Axios (`read-pages`)
- Login, inregistrare si navigation guards (`auth-pages`)

## Options considered

| Option | Pros | Cons | Decision |
| --- | --- | --- | --- |
| Vuetify | Recomandat in cerinta; responsive; formulare cu reguli | Pachet mare | chosen |
| CSS scris de mana | Apreciat de profesor | Mult mai mult timp | rejected |
| JavaScript | La fel ca API-ul | Fara verificare de tipuri | chosen |
| TypeScript | Verificare de tipuri | Greu de modificat live la prezentare | rejected |

Sources:

- https://vuejs.org/guide/quick-start.html
- https://vuetifyjs.com/en/getting-started/installation/
- https://vite.dev/config/server-options.html

## Constraints and assumptions

- Node 24.24; create-vue cere minimum 22.18.
- Interfata este in romana, cu diacritice.

## Impact

- Code areas touched: `web/` (nou), comenzile `web` din `AGENTS.md`
- Blast radius: low; API-ul nu se modifica
- Increment budget: codul scris de noi incape; scheletul create-vue si pachetele lui (Vue, Router, Pinia), plus Vuetify si iconitele, depasesc limita de o dependenta. Exceptie aprobata, pentru ca proiectul nu poate porni fara ele.

## Split and placeholders

R6 este un placeholder, inlocuit de lista de evenimente in `read-pages`.

## Follow-ups

- None

## Open questions

- None
