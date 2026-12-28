import { getDb } from '../config/firebase.js';

// Citire minima, doar ca sa aflam daca Firestore raspunde.
export async function pingDatabase() {
  await getDb().collection('events').limit(1).get();
}
