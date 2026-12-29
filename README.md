# Event Management System

Aplicatie full-stack pentru evenimente si bilete: Vue 3 + Express + Cloud Firestore.

## Structura

- `api/` — API REST (Express)
- `web/` — frontend (Vue 3, Vuetify, Pinia)
- `docs/ARCHITECTURE.md` — deciziile arhitecturale

## Pornire API

```bash
cd api
npm install
cp .env.example .env   # apoi completeaza valorile
npm run dev            # porneste cu reincarcare automata
```

Cheia contului de serviciu Firebase (Project settings -> Service accounts) se salveaza ca
`api/serviceAccountKey.json`. Fisierul este ignorat de Git si nu se publica niciodata.

Verificare: http://localhost:3000/api/health (API-ul) si http://localhost:3000/api/health/db (baza de date)

## Date de test

```bash
npm --prefix api run seed
```

Scrie in Firestore categorii, utilizatori, evenimente si bilete, cu ID-uri `seed-`. Se poate rula din nou:
datele de test revin la starea initiala, iar documentele create din aplicatie raman.

## Pornire frontend

Intr-un al doilea terminal, cu API-ul pornit:

```bash
cd web
npm install
npm run dev
```

Aplicatia este la http://localhost:5173. Cererile catre `/api` ajung la API prin proxy-ul Vite.
Este nevoie de Node 24 (sau minimum 22.18).

## Verificari

```bash
npm --prefix api test
npm --prefix api run lint
npm --prefix web test
npm --prefix web run lint
npm --prefix web run build
```

## Reguli Firestore

Regulile sunt in `firestore.rules`. Dupa o modificare, se publica din Firebase Console -> Firestore -> Rules.
