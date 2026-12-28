# Standarde de securitate

- **SEC-1.** Parolele sunt gestionate de Firebase Authentication; nu se stocheaza si nu se logheaza.
- **SEC-2.** `requireAuth` verifica tokenul Firebase din `Authorization: Bearer`; lipsa sau invalid inseamna 401.
- **SEC-3.** Rolul (`requireRole`) si proprietatea asupra resursei se verifica in API; refuzul este 403.
- **SEC-4.** Browserul nu scrie niciodata in Firestore sau Storage; regulile blocheaza scrierea.
- **SEC-5.** Admin SDK ignora regulile Firestore, deci fiecare drept se verifica in API.
- **SEC-6.** Cheia contului de serviciu si `.env` nu ajung in Git, in `web/` sau in loguri.
- **SEC-7.** `helmet` pe toate raspunsurile; `cors` doar pentru adresa frontend-ului.
- **SEC-8.** Clientul nu poate trimite campuri controlate de server (`seats`, `organizer`, `role`, `pricePaid`).
