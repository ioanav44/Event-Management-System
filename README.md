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

Verificare: http://localhost:3000/api/health
