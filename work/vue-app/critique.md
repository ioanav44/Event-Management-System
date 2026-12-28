---
task: vue-app
artifact: critique
round: 1
plan_version: 1
verdict: changes-requested   # approved | changes-requested
---

# Plan critique: vue-app, round 1

## Checklist

| Check | Result | Notes |
| --- | --- | --- |
| Every requirement in `scope.md` is covered | pass | R1-R6 au pasi; verificarea R5 pe ecran lipseste (S1) |
| One logical increment; existing behavior keeps working | pass | API-ul nu se modifica |
| Within the increment budget (files, lines, dependencies) | pass | Estimarea mea: 150-200 linii, 10 fisiere de productie; dependentele au exceptie in scope |
| Testable: essential tests mapped to requirements, commands given | fail | Testul generat `App.spec.js` pica dupa Step 2 (C1) |
| Concise: under about 200 lines, snippets only for critical parts | pass | 139 de linii |
| Follows `docs/standards/` (rule IDs) | fail | TEST-6: soarta testului generat nu este decisa (C1) |
| Consistent with `docs/ARCHITECTURE.md` | pass | `web/` cu create-vue, Router si Pinia |
| No over-engineering | pass | |
| Placeholders recorded, with what removes them | pass | TD-vue-app-1, eliminat de `read-pages` |
| Snippets correct and secure | pass | Verificate in pachetele publicate: flag-urile create-vue, `mobile`, `ro`, `server.deps.inline`; proxy-ul Vite 8 raspunde 502 cand API-ul este oprit |
| Risks identified | pass | Riscul `ResizeObserver` pare depasit (S3) |

## Required changes

| ID | Plan section | Problem | Required change |
| --- | --- | --- | --- |
| C1 | Context, Step 1, Tests | Cu `--bare --vitest`, create-vue genereaza si `src/__tests__/App.spec.js`, care monteaza `App` si cauta textul "You did it!". Planul nu il mentioneaza. Dupa ce `App.vue` este inlocuit, testul pica, deci `npm --prefix web test` si R1 pica; stergerea lui mai tarziu ar incalca aparent TEST-6 | Mentioneaza fisierul in Context si sterge-l in Step 1, inainte de commitul scheletului, ca si `counter.js`: este cod demonstrativ, nu un test al proiectului. Alternativa: rescrie-l ca test pentru `App.vue` (S1) si noteaza asta in Tests |

## Suggestions

- S1. T3 verifica doar store-ul, iar R5 cere un snackbar afisat. Adauga R5 la verificarile manuale (butonul "Încearcă din nou") sau verifica in `App.spec.js` ca `notify()` afiseaza mesajul.
- S2. Step 2 sa numeasca importurile `vuetify/styles` si `@mdi/font/css/materialdesignicons.css`: `vite-plugin-vuetify` importa doar componentele si stilurile lor, nu stilurile globale sau fontul de iconite.
- S3. In versiunea actuala, Vuetify 4 foloseste `useResizeObserver` din `@vuetify/v0`, care nu face nimic cand `ResizeObserver` lipseste. Adauga clasa goala doar daca un test pica fara ea.
- S4. T1: jsdom are implicit latimea 1024, sub pragul `lg` (1145) din Vuetify 4, deci varianta de telefon. Testul seteaza `window.innerWidth` inainte de `createVuetify` si monteaza componenta intr-un `v-app`, pentru ca `v-app-bar` cere un layout parinte.

## Decision

changes-requested: se ruleaza din nou task-planning, doar pentru C1; restul planului este bun.
