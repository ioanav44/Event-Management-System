---
task: vue-app
artifact: plan
version: 2               # +1 for every revision
scope_version: 1
answers_critique_round: 1   # the critique round this version answers; 0 for the first version
---

# Plan: Proiectul Vue

## Summary

`web/` se genereaza cu create-vue, fara cod demonstrativ, apoi primeste Vuetify, layout-ul, doua pagini,
store-ul `ui` pentru mesaje si proxy-ul catre API. Pagina Acasa arata temporar starea API-ului.

## Context

- create-vue 3.20261210 (`--router --pinia --vitest --eslint --bare`) genereaza Vue 3.5, Vue Router 5, Pinia 4, Vite 8, Vitest 5, ESLint cu Oxlint; un router fara rute, store-ul exemplu `counter` si testul exemplu `src/__tests__/App.spec.js`, care asteapta textul "You did it!".
- Script-ul generat `test:unit` ramane deschis (watch); `AGENTS.md` cere o comanda care se termina.
- `api/src/config/env.js`: `CLIENT_URL` este implicit `http://localhost:5173`, portul implicit Vite.
- `GET /api/health` exista deja in `main`.

## Files

Fisierele generate de create-vue nu sunt numarate; sunt intr-un commit separat.

| # | File | Action | Purpose |
| --- | --- | --- | --- |
| 1 | `web/vite.config.js` | modify | plugin-ul Vuetify, proxy `/api` |
| 2 | `web/src/plugins/vuetify.js` | create | tema, iconitele, textele Vuetify in romana |
| 3 | `web/src/main.js` | modify | inregistreaza Vuetify |
| 4 | `web/src/router/index.js` | modify | rutele Acasa si 404 |
| 5 | `web/src/App.vue` | modify | layout-ul si snackbar-ul global |
| 6 | `web/src/components/AppNavigation.vue` | create | bara de sus si meniul de telefon |
| 7 | `web/src/stores/ui.js` | create | `snackbar`, `notify()` |
| 8 | `web/src/stores/apiStatus.js` | create | starea API-ului (placeholder) |
| 9 | `web/src/views/EventsListView.vue` | create | pagina Acasa |
| 10 | `web/src/views/NotFoundView.vue` | create | pagina 404 |
| 11 | `web/vitest.config.js`, `web/src/__tests__/*.spec.js` | modify / create | testele T1-T5 |
| 12 | `AGENTS.md` | modify | comenzile `web/` |

## Steps

### Step 1. Scheletul

Din radacina: `npx create-vue@latest web --router --pinia --vitest --eslint --bare`, apoi `npm --prefix web install`.
Inainte de commit, sterge codul demonstrativ: `src/stores/counter.js`, `src/__tests__/App.spec.js` (verifica doar pagina exemplu,
inlocuita la pasul 2) si `web/README.md` (instructiunile stau in `README.md` din radacina). Pana la T1, `vitest run` primeste
`--passWithNoTests`; optiunea se scoate la pasul 2.
In `package.json`: `"test": "vitest run"` in locul lui `test:unit`. In `index.html`: `lang="ro"` si titlul
`Event Management System`. In `AGENTS.md`, comenzile install, build, test, lint si dev primesc si varianta `npm --prefix web ...`.

### Step 2. Vuetify si layout-ul

Instaleaza `vuetify@4` si `@mdi/font@7`, iar ca devDependency `vite-plugin-vuetify@2`, care importa doar componentele folosite.
`plugins/vuetify.js` importa `vuetify/styles` si `@mdi/font/css/materialdesignicons.css`, pe care plugin-ul Vite nu le adauga.
`createVuetify` primeste tema deschisa, `display.mobileBreakpoint: 'md'` (implicit, si un laptop ingust ar primi meniul de telefon), iconitele `mdi` si limba `ro` din `vuetify/locale`.
`AppNavigation.vue` are o singura lista de linkuri, folosita in ambele meniuri; `useDisplay().mobile` alege varianta:

```vue
<v-app-bar color="primary">
  <v-app-bar-nav-icon v-if="mobile" aria-label="Deschide meniul" @click="drawer = !drawer" />
  <v-app-bar-title>Event Management System</v-app-bar-title>
  <template v-if="!mobile" #append>
    <v-btn v-for="link in links" :key="link.to" :to="link.to">{{ link.title }}</v-btn>
  </template>
</v-app-bar>
<v-navigation-drawer v-if="mobile" v-model="drawer" temporary> ... </v-navigation-drawer>
```

In `vitest.config.js`: `server.deps.inline: ['vuetify']`, altfel Node nu poate incarca fisierele CSS din Vuetify.
T1 seteaza `window.innerWidth` inainte de `createVuetify` si monteaza componenta in `v-app`. Adauga T1.

### Step 3. Rutele

`/` incarca `EventsListView`, iar `/:pathMatch(.*)*`, `NotFoundView`, cu un buton spre Acasa. `NotFoundView` se
incarca la cerere, cu `import()`. Adauga T2.

### Step 4. Mesajele globale

`stores/ui.js`: `snackbar` (`visible`, `message`, `type`) si `notify(message, type = 'info')`.
`App.vue` contine un singur `v-snackbar` legat de store. Adauga T3 si T5.

### Step 5. Proxy-ul si starea API-ului

In `vite.config.js`: `server.proxy = { '/api': 'http://localhost:3000' }`.
Componentele nu apeleaza API-ul direct, ci prin store:

```javascript
// TODO(TD-vue-app-1): inlocuit de lista de evenimente in read-pages.
async function check() {
  status.value = 'loading';
  try {
    const response = await fetch('/api/health');
    // Cand API-ul este oprit, proxy-ul Vite raspunde cu o eroare 5xx, nu cu o exceptie.
    status.value = response.ok ? 'online' : 'offline';
  } catch {
    status.value = 'offline';
  }
}
```

`EventsListView` apeleaza `check()` in `onMounted` si afiseaza cate un `v-alert` pentru `online` si `offline`, cu butonul
"Încearcă din nou" la `offline`; acesta apeleaza `notify()` cu rezultatul. Adauga T4.

## Interfaces and data

| Path | View |
| --- | --- |
| `/` | `EventsListView` |
| `/:pathMatch(.*)*` | `NotFoundView` |

Dependente noi: Vue, Vue Router, Pinia (create-vue), `vuetify` 4, `@mdi/font` 7; exceptia este aprobata in scope.

## Tests

| ID | File | Checks | Requirement | New / existing |
| --- | --- | --- | --- | --- |
| T1 | `web/src/__tests__/AppNavigation.spec.js` | pe latime mica apare butonul de meniu; pe latime mare apar linkurile | R2 | new |
| T2 | `web/src/__tests__/router.spec.js` | o adresa necunoscuta ajunge la `NotFoundView` | R3 | new |
| T3 | `web/src/__tests__/ui.spec.js` | `notify()` seteaza mesajul, tipul si vizibilitatea | R5 | new |
| T5 | `web/src/__tests__/App.spec.js` | dupa `notify()`, mesajul apare in pagina | R5 | new |
| T4 | `web/src/__tests__/apiStatus.spec.js` | raspuns bun: `online`; eroare 500 si retea cazuta: `offline` (`fetch` fals) | R6 | new |

Commands: `npm --prefix web test`, `npm --prefix web run lint`, `npm --prefix web run build` (R1).
Verificari manuale, cu API-ul pornit si apoi oprit: `http://localhost:5173/api/health` raspunde 200 (R4); pagina Acasa
la latimea de telefon si de laptop (R2); pagina 404 (R3); mesajul pentru API oprit (R6) si snackbar-ul dupa "Încearcă din nou" (R5).

## Placeholders and tech debt

| Placeholder | Why | Removed by |
| --- | --- | --- |
| TD-vue-app-1: starea API-ului pe pagina Acasa | lista de evenimente cere rutele din `read-api` | `read-pages` |

## Size

- Production code: about 150 changed lines in 10 files, fara schelet; new runtime dependencies: cele aprobate in scope
- Increment budget: fits, cu exceptia aprobata

## Risks

- jsdom nu are toate functiile unui browser: un inlocuitor se adauga doar daca un test pica fara el.
- Lint-ul generat foloseste `--fix`, deci modifica fisiere: se verifica `git status` dupa rulare.

## Changes since the previous version

- C1: testul exemplu `App.spec.js` este mentionat in Context si sters la pasul 1; T5 este testul real pentru `App.vue`.
- Sugestiile S1-S4 sunt incluse: verificarea snackbar-ului, importurile de stiluri, `ResizeObserver` si latimea in T1.
