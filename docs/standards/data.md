# Standarde pentru date

- **DATA-1.** Rutele nu apeleaza Firestore direct; accesul la date sta in servicii.
- **DATA-2.** Un singur modul initializeaza Admin SDK si exporta conexiunea.
- **DATA-3.** Datele se modeleaza dupa ecrane: ce se afiseaza impreuna sta impreuna; copiile se actualizeaza cand se schimba originalul.
- **DATA-4.** O verificare urmata de o scriere (locuri, unicitate) ruleaza intr-o tranzactie.
- **DATA-5.** Contoarele se modifica cu `FieldValue.increment()`.
- **DATA-6.** Testele nu folosesc baza de date reala.
