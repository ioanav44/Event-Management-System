---
task: firestore-connection
artifact: plan
version: 1               # +1 for every revision
scope_version: 1
answers_critique_round: 0   # the critique round this version answers; 0 for the first version
---

# Plan: Conexiunea API-ului la Firestore

## Summary

Un modul creeaza conexiunea la prima folosire, nu la pornire, deci API-ul porneste si fara cheie.
Un serviciu citeste din Firestore, iar ruta `/api/health/db` transforma orice esec in 503.
Regulile Firestore intra in repository; API-ul primeste ESLint si teste `node:test`.

## Context

- `api/src/config/firebase.js` (necomis): citeste cheia la import; fara cheie opreste tot API-ul, contrar R2.
- `api/src/routes/health.js` (necomis): apeleaza Firestore direct din ruta, contrar DATA-1.
- `api/src/utils/httpError.js`: `HttpError(status, message, details)`, refolosit pentru 503.
- `api/src/middleware/errorHandler.js`: trimite `err.message` in development, mesaj generic in productie; nu se modifica.
- `.gitignore`: ignora deja `.env` si `serviceAccountKey.json`.
- `api/scripts/seed.js` si modelul din `docs/ARCHITECTURE.md` (necomise) apartin de `seed-data`; raman in stash.

## Files

| # | File | Action | Purpose |
| --- | --- | --- | --- |
| 1 | `api/package.json`, `api/package-lock.json` | modify | `firebase-admin`, ESLint, scripturile `test` si `lint`, Node 22+ |
| 2 | `api/eslint.config.js` | create | regulile de lint |
| 3 | `api/src/config/env.js` | modify | `serviceAccountPath` |
| 4 | `api/.env.example` | modify | `FIREBASE_SERVICE_ACCOUNT_PATH` |
| 5 | `api/src/config/firebase.js` | create | `getDb()` |
| 6 | `api/src/services/databaseService.js` | create | `pingDatabase()` |
| 7 | `api/src/routes/health.js` | modify | `GET /api/health/db` |
| 8 | `api/test/health.test.js` | create | T1-T3 |
| 9 | `firestore.rules`, `firebase.json` | create | regulile si legatura lor cu Firebase CLI |

## Steps

### Step 1. Teste si lint

Instaleaza ca devDependencies `eslint@10`, `@eslint/js@10`, `globals@17`. In `package.json`: `"test": "node --test"`,
`"lint": "eslint ."`, `engines.node` devine `>=22`. `eslint.config.js`: `js.configs.recommended`, variabilele globale
Node, plus `eqeqeq`, `prefer-const` si `no-var` (JS-2, JS-3, JS-8).
Creeaza `api/test/health.test.js` cu T1. `app.js` se importa si porneste pe portul 0 (TEST-2).

### Step 2. Conexiunea

Instaleaza `firebase-admin@14`. In `env.js`, `serviceAccountPath` se calculeaza fata de folderul `api/`
(`import.meta.dirname`), cu valoarea implicita `serviceAccountKey.json`. In `firebase.js` (DATA-2):

```javascript
let db;

// Conexiunea se creeaza la prima folosire: fara cheie, restul API-ului functioneaza.
export function getDb() {
  if (!db) {
    const serviceAccount = JSON.parse(readFileSync(config.serviceAccountPath, 'utf8'));
    db = getFirestore(initializeApp({ credential: cert(serviceAccount) }));
  }
  return db;
}
```

`databaseService.js` exporta `pingDatabase()`: `await getDb().collection('events').limit(1).get()` (DATA-1).

### Step 3. Ruta de verificare

`health.js` exporta `createHealthRouter(checkDatabase = pingDatabase)`, ca testele sa foloseasca o verificare falsa
(TEST-4). `app.js` foloseste `createHealthRouter()`. Ruta nu trimite detalii interne (API-6):

```javascript
router.get('/db', async (req, res) => {
  try {
    await checkDatabase();
  } catch (error) {
    // Cauza reala ramane in logul serverului, clientul primeste doar mesajul general.
    console.error('[FIRESTORE]', error);
    throw new HttpError(503, 'Baza de date nu este disponibila');
  }
  res.status(200).json({ status: 'ok', database: 'firestore' });
});
```

Adauga T2 si T3. T2 ruleaza aplicatia reala cu `FIREBASE_SERVICE_ACCOUNT_PATH` setat, inainte de import, la un fisier
inexistent; `dotenv` nu suprascrie variabilele deja setate.

### Step 4. Regulile Firestore

`firebase.json` contine doar `{ "firestore": { "rules": "firestore.rules" } }`. `firestore.rules` (SEC-4):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /events/{eventId} {
      // Doar get, nu si list: browserul urmareste locurile unui singur eveniment.
      allow get: if request.auth != null && resource.data.status != 'draft';
    }
    // Restul este refuzat implicit; regula este scrisa explicit pentru claritate.
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

## Interfaces and data

| Method | Path | Responses |
| --- | --- | --- |
| GET | `/api/health` | 200, neschimbat |
| GET | `/api/health/db` | 200 `{ status, database }`; 503 `{ error }` |

Formatul `{ error: "mesaj" }` ramane cel actual; formatul nou (API-4) este in `read-api`, conform scope-ului.
Configuratie noua: `FIREBASE_SERVICE_ACCOUNT_PATH`. Modelul de date nu se schimba.

## Tests

| ID | File | Checks | Requirement | New / existing |
| --- | --- | --- | --- | --- |
| T1 | `api/test/health.test.js` | `GET /api/health` raspunde 200, fara cheie | R2, R4 | new |
| T2 | `api/test/health.test.js` | fara cheie, `/api/health/db` raspunde 503, iar corpul nu contine calea fisierului | R2 | new |
| T3 | `api/test/health.test.js` | cu o verificare falsa care reuseste, ruta raspunde 200 | R1 | new |

Commands: `npm --prefix api test`, `npm --prefix api run lint`.
Verificari manuale: `GET /api/health/db` cu cheia reala raspunde 200 (R1); `git check-ignore api/.env api/serviceAccountKey.json`
afiseaza ambele cai (R5); regulile se verifica in Rules Playground din Firebase Console (R3).

## Placeholders and tech debt

| Placeholder | Why | Removed by |
| --- | --- | --- |
| Regulile nu au teste automate | emulatorul cere Java 25 | `rules-tests` |

## Size

- Production code: about 80 changed lines in 9 files; new runtime dependencies: `firebase-admin`
- Increment budget: fits

## Risks

- Regulile din repository difera de cele publicate: studentul le publica din consola inainte de merge.
- `firebase-admin` 14 schimba API-ul fata de 13: se folosesc doar importurile modulare, pastrate in 14.
