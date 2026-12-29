# Arhitectura — Event Management System

Aplicatie single-page full-stack pentru evenimente si bilete: utilizatorii vad evenimente pe categorii,
se inscriu si primesc bilete; organizatorii gestioneaza evenimentele si fac check-in.

Fiecare decizie are: **ce am ales**, **de ce** si **ce alternative au existat**.

## Structura repository-ului

| Folder | Continut |
|---|---|
| `api/` | API REST in Express (Node.js) |
| `web/` | Frontend Vue 3 (create-vue, Vue Router, Pinia) |
| `docs/` | Documentatie, inclusiv acest fisier |

**De ce un singur repository (monorepo):** frontend-ul si API-ul evolueaza impreuna (o ruta noua
in API vine de obicei cu o pagina noua in Vue), deci un commit poate cuprinde ambele parti.
*Alternativa:* doua repository-uri separate — mai greu de sincronizat pentru un proiect individual.

## Decizii — API (etapa 1)

### D1. Express 5 cu module ES (`import`/`export`)
- **Ales:** Express 5, `"type": "module"` in `package.json`.
- **De ce:** Express 5 trimite automat erorile din functiile `async` catre middleware-ul de erori
  (nu mai e nevoie de `try/catch` + `next(err)` in fiecare ruta). Modulele ES sunt standardul actual
  si aceeasi sintaxa ca in Vue.
- **Alternative:** Express 4 (necesita wrapper pentru erori async), CommonJS (`require`).

### D2. Separarea `app.js` / `server.js`
- **Ales:** `app.js` construieste aplicatia (middleware-uri, rute), `server.js` doar o porneste.
- **De ce:** aplicatia poate fi importata in teste fara sa ocupe un port.
- **Alternativa:** totul intr-un singur fisier — mai simplu, dar greu de testat.

### D3. Middleware-uri de baza (in ordinea din `app.js`)
1. `helmet` — headere HTTP de securitate.
2. `cors` — doar originea din `CLIENT_URL` (frontend-ul) poate apela API-ul din browser.
3. `morgan` — logging pentru fiecare cerere (`dev` colorat local, `combined` in productie).
4. `express.json()` — parseaza corpul JSON al cererilor (limita 1 MB).
5. Rutele aplicatiei sub prefixul `/api`.
6. `notFound` — 404 in format JSON pentru rute inexistente.
7. `errorHandler` — tratarea centralizata a erorilor; foloseste `err.status` (400, 404, 409...)
   sau 500. In productie nu expune mesajele erorilor interne.

- **Alternative la logging:** `winston`/`pino` (loguri structurate) — inutil de complexe aici.

### D4. Variabile de mediu
- **Ales:** fisier `.env` citit cu `dotenv`, centralizat in `src/config/env.js`.
  In repository intra doar `.env.example` (fara valori secrete).
- **De ce:** secretele (cheia contului de serviciu Firebase) si setarile care difera intre
  local si productie nu stau in cod. Un singur loc de unde se citeste configuratia.
- **Alternativa:** flag-ul `node --env-file` (Node 20.6+) — functioneaza, dar `dotenv` e mai
  cunoscut si merge identic pe orice platforma de deploy.

### D5. Format unic pentru erori
- **Ales:** orice eroare raspunde cu `{ "error": "mesaj", "details": { camp: "mesaj" } }`.
- **De ce:** frontend-ul afiseaza mesajele intr-un singur fel (etapa 9), inclusiv pe campuri.

## Decizii — Firestore (task `firestore-connection`)

### D11. Doar API-ul scrie in Firestore
- **Ales:** Admin SDK in API; `firestore.rules` refuza orice scriere din browser.
- **De ce:** validarile si drepturile se verifica intr-un singur loc, iar cheia ramane pe server.
- **Exceptie:** un utilizator logat poate citi direct un singur eveniment care nu este `draft`, pentru locurile live.
- **Alternativa:** SDK-ul client in browser — ar muta validarea in reguli.

### D12. Conexiunea se creeaza la prima folosire
- **Ales:** `getDb()` in `api/src/config/firebase.js`.
- **De ce:** API-ul porneste si testele ruleaza fara cheie.
- **Alternativa:** conectarea la import — fara cheie, tot API-ul s-ar opri.

### D13. Verificarea bazei de date are limita de 5 secunde
- **De ce:** cand reteaua nu merge, clientul Firestore reincearca circa 43 de secunde.
- **Raspuns:** 503, cu cauza reala doar in logul serverului.

## Decizii — Frontend (task `vue-app`)

### D14. Vuetify pentru interfata
- **De ce:** layout responsive si formulare cu validare, recomandat in cerinta.
- **Alternativa:** CSS scris de mana — mai mult timp.

### D15. Componentele nu apeleaza API-ul direct
- **Ales:** pagina -> store Pinia -> `/api/...` -> proxy Vite -> Express.
- **De ce:** starea de incarcare si erorile sunt tratate intr-un singur loc.
- **Alternativa:** `fetch` in fiecare componenta — cod repetat.

### D16. Proxy Vite in dezvoltare
- **De ce:** browserul vorbeste cu o singura adresa, deci codul foloseste cai relative si nu depinde de CORS.
- **Alternativa:** adresa completa a API-ului in frontend.

### D17. Mesajele globale stau in store-ul `ui`
- **Ales:** `notify(mesaj, tip)` si un singur snackbar, in `App.vue`.
- **Alternativa:** cate un snackbar in fiecare pagina.

## Modelul de date (Firestore)

_Se completeaza la etapa 3._
