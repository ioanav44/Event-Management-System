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

## Modelul de date (Firestore)

_Se completeaza la etapa 3._
