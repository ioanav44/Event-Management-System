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

Datele sunt modelate dupa ecranele aplicatiei: o pagina se construieste dintr-o singura citire sau
dintr-un singur query. Legaturile se pastreaza prin ID-uri, iar ce se afiseaza impreuna se copiaza.

| Colectie | Ce contine | Query-uri |
|---|---|---|
| `categories/{id}` | `name`, `nameLower`, `description`, `color`, `eventCount` | lista categoriilor, filtrul din lista |
| `events/{id}` | evenimentul complet, cu locurile si copia categoriei | lista cu filtre, pagina evenimentului, evenimentele unui organizator |
| `tickets/{id}` | biletul, cu datele copiate ale evenimentului si ale participantului | biletele mele, participantii, check-in |
| `events/{id}/waitlist/{uid}` | un loc in lista de asteptare (bonus) | primul din lista |
| `users/{uid}` | `displayName`, `email`, `role` (`participant` / `organizer`) | profilul meu |

Campurile compuse din `events`:

| Camp | Forma |
|---|---|
| `category` | `{ id, name, color }` |
| `venue` | `{ name, address, city }` |
| `organizer` | `{ uid, displayName }` |
| `ticketTypes` | `{ student: { label, price, capacity }, ... }` |
| `seats` | `{ available: { student: 38 }, sold: { student: 12 } }` |
| `status` | `draft`, `published` sau `cancelled` |

`totalAvailable` si `minPrice` sunt calculate, pentru filtre si sortare. Un bilet are starea `active`,
`checked_in` sau `cancelled`.

### D6. Categoria este copiata in eveniment
- **Ales:** `category: { id, name, color }` in fiecare eveniment.
- **De ce:** cardul unui eveniment se afiseaza dintr-o singura citire.
- **Alternativa:** doar `categoryId` si o citire separata — model relational, cu mai multe citiri.
- **Cost:** la redenumirea unei categorii, API-ul actualizeaza si evenimentele ei.

### D7. Locatia este incorporata in eveniment
- **De ce:** nu are ecran propriu si se citeste mereu impreuna cu evenimentul.
- **Alternativa:** o colectie `venues`.

### D8. Locurile sunt un map pe tip de bilet
- **Ales:** `seats.available.student`, modificat cu `FieldValue.increment()` in tranzactie.
- **De ce:** se schimba un singur camp, fara a rescrie restul, iar doua rezervari simultane nu pot lua acelasi loc.
- **Alternative:** un array de tipuri (trebuie citit si rescris intreg); numararea biletelor la fiecare afisare.

### D9. Biletele sunt o colectie separata
- **De ce:** se cauta si dupa utilizator, si dupa eveniment.
- **Alternative:** subcolectia `events/{id}/tickets`, cu `collectionGroup`; un array in eveniment, limitat la 1 MB.

### D10. Biletul pastreaza pretul platit
- **Ales:** `pricePaid` si `ticketLabel` sunt copiate la cumparare.
- **De ce:** o schimbare de pret nu modifica biletele vechi.
- **Alternativa:** citirea pretului curent din eveniment.

### Date de test
`npm run seed` (in `api/`) scrie 6 categorii, 40 de evenimente, 12 utilizatori si biletele lor. Documentele au ID-uri
fixe `seed-*`, deci o rulare noua le readuce la starea initiala. Datele evenimentelor sunt relative la ziua rularii.
