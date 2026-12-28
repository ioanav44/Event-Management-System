# Standarde de testare

- **TEST-1.** API: `node:test` si `node:assert/strict`, in `api/test/*.test.js`. Frontend: Vitest.
- **TEST-2.** Testele HTTP pornesc aplicatia pe portul 0 (un port liber).
- **TEST-3.** Doar teste esentiale: succesul fiecarei cerinte si erorile care protejeaza securitatea sau datele.
- **TEST-4.** Testele sunt independente si nu apeleaza servicii reale.
- **TEST-5.** Numele testului descrie comportamentul.
- **TEST-6.** Un test existent nu se sterge si nu se slabeste ca sa treaca suita.
