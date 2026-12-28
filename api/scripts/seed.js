// Scrie datele de test in Firestore: npm run seed
// Documentele seed-* revin la starea initiala; celelalte documente nu sunt atinse.
import { getDb } from '../src/config/firebase.js';
import { buildSeedData } from './seedData.js';

const db = getDb();
const data = buildSeedData();

// Un singur batch: se scriu toate documentele sau niciunul.
const batch = db.batch();
for (const [collection, documents] of Object.entries(data)) {
  for (const { id, data: fields } of documents) {
    batch.set(db.collection(collection).doc(id), fields);
  }
}
await batch.commit();

for (const [collection, documents] of Object.entries(data)) {
  console.log(`${collection}: ${documents.length} documente`);
}
