# Event Management System

Aplicatie full-stack pentru evenimente si bilete: Vue 3 + Express + Cloud Firestore.

## Structura

- `api/` — API REST (Express)
- `web/` — frontend (Vue 3) — _in lucru_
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

## Verificari

```bash
npm --prefix api test
npm --prefix api run lint
```

## Reguli Firestore

Regulile sunt in `firestore.rules`. Dupa o modificare, se publica din Firebase Console -> Firestore -> Rules.
