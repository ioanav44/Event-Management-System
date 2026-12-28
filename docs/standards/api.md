# Standarde API

Adaptate dupa standardele din repository-ul cursului (fluxul cu coding agents).

- **API-1.** Resursele sunt substantive la plural (`/api/events/:id`). Exceptii: `/auth/register` si actiunile care nu sunt CRUD (`/events/:id/cancel`, `/checkin`).
- **API-2.** GET citeste, POST creeaza, PATCH modifica doar campurile primite, DELETE sterge.
- **API-3.** Coduri: 200 citire/modificare, 201 creare, 204 stergere, 400 date invalide, 401 neautentificat, 403 fara drept, 404 inexistent, 409 conflict, 413 fisier prea mare, 500 eroare interna.
- **API-4.** Format unic: `{ "error": { "code", "message", "details": [{ "field", "message" }] } }`; `details` doar la validare.
- **API-5.** Orice camp este validat in API cu Zod; campurile necunoscute sunt respinse.
- **API-6.** Un singur 404 si un singur `errorHandler`, ultimele in `app.js`. Clientul nu primeste detalii despre erorile 500.
- **API-7.** `app.js` construieste aplicatia, `server.js` o porneste.
- **API-8.** JSON in camelCase, date calendaristice ISO 8601.
