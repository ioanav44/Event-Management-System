---
task: vue-app
artifact: dev-log
plan_version: 2
round: 2                 # +1 for each fix round after a review or a test report
status: done             # in-progress | done
---

# Development log: vue-app

## Increment 1: plan step "1. Scheletul"

- Commit: `7370676` Creeaza proiectul Vue
- Changes: `web/`: scheletul create-vue, fara codul demonstrativ; `web/index.html`: limba si titlul; `AGENTS.md`: comenzile `web/`
- Decisions: `App.vue` contine doar titlul si `RouterView` pana la pasul 2
- Tests: none; `vitest run --passWithNoTests` pana la pasul 2
- Review focus: none
- Deviation from the plan: none

## Increment 2: plan step "2. Vuetify si layout-ul"

- Commit: `353da11` Adauga Vuetify si meniul aplicatiei
- Changes: `web/src/plugins/vuetify.js`: tema, limba, pragul pentru telefon; `web/src/components/AppNavigation.vue`: meniurile; `web/src/App.vue`, `web/src/main.js`; `web/vite.config.js`, `web/vitest.config.js`; `web/package.json`, `web/package-lock.json`
- Decisions: o singura lista de linkuri pentru ambele meniuri
- Tests: T1, butonul pe 400 px si linkurile pe 1400 px
- Review focus: comportamentul la pragul `md` (840 px)
- Deviation from the plan: T1 inlocuieste si `matchMedia`, nu doar `innerWidth`; Vuetify 4 citeste latimea prin `matchMedia`, iar jsdom raspunde pentru o fereastra fixa. Fara impact asupra aplicatiei

## Increment 3: plan step "3. Rutele"

- Commit: `f4502a2` Adauga paginile Acasa si 404
- Changes: `web/src/router/index.js`; `web/src/views/EventsListView.vue`, `web/src/views/NotFoundView.vue`
- Decisions: none
- Tests: T2, o adresa necunoscuta ajunge la ruta `not-found`
- Review focus: none
- Deviation from the plan: none

## Increment 4: plan step "4. Mesajele globale"

- Commit: `475d93b` Adauga mesajele globale
- Changes: `web/src/stores/ui.js`: `notify()`; `web/src/App.vue`: snackbar-ul
- Decisions: T5 foloseste un router de test, ca sa nu apeleze API-ul
- Tests: T3, store-ul; T5, mesajul apare in pagina
- Review focus: none
- Deviation from the plan: T5 inlocuieste `visualViewport`, care lipseste din jsdom (risc prevazut in plan)

## Increment 5: plan step "5. Proxy-ul si starea API-ului"

- Commit: `87dcf57` Leaga aplicatia de API prin proxy
- Changes: `web/vite.config.js`: proxy-ul; `web/src/stores/apiStatus.js`: `check()`; `web/src/views/EventsListView.vue`: starea si butonul de reincercare
- Decisions: none
- Tests: T4, trei cazuri cu `fetch` fals
- Review focus: tratarea raspunsului 5xx de la proxy
- Deviation from the plan: none

## Increment 6: "round 2: F1"

- Commit: `75faca2` Corecteaza stilul titlului
- Changes: `web/src/views/EventsListView.vue`: `text-headline-large`, clasa din Vuetify 4
- Decisions: none
- Tests: none
- Review focus: none
- Deviation from the plan: none

## Increment 7: "round 2: F2"

- Commit: `c08fb51` Afiseaza complet mesajele consecutive
- Changes: `web/src/stores/ui.js`: fiecare mesaj are un `id`; `web/src/App.vue`: `:key` pe `v-snackbar`
- Decisions: none
- Tests: T3, actualizat cu `id`; test nou, doua mesaje au `id`-uri diferite
- Review focus: schimbarea `:key` recreeaza snackbar-ul
- Deviation from the plan: completare ceruta de F2

## Commands

| Command | Result |
| --- | --- |
| test: `npm --prefix web test` | 9 passed, 0 failed |
| lint: `npm --prefix web run lint` | no problems |
| build: `npm --prefix web run build` | ok |

## Notes for testing

- Doua terminale: `npm --prefix api run dev` si `npm --prefix web run dev`; aplicatia este la `http://localhost:5173`.
- Pentru R6, opreste API-ul si reincarca pagina.
