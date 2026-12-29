# Tech debt

Open shortcuts and placeholders. Each item comes from the `tech-debt.md` of a task or from a finding its code review accepted as debt; placeholders carry the same ID in a `TODO(<id>)` comment.

| ID | Location | Description | Removed by | Status |
| --- | --- | --- | --- | --- |
| TD-firestore-connection-1 | `firestore.rules` | Regulile nu au teste automate in repository; au fost verificate manual pe emulator (firebase-tools 15, Java 23) | rules-tests | open |
| TD-vue-app-1 | `web/src/stores/apiStatus.js` | Pagina Acasa arata starea API-ului in locul listei de evenimente | read-pages | open |
