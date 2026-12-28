// Conectarea la Cloud Firestore cu contul de serviciu (Firebase Admin SDK).
import { readFileSync } from 'node:fs';
import { cert, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

import { config } from './env.js';

let db;

// Conexiunea se creeaza la prima folosire: fara cheie, restul API-ului functioneaza.
export function getDb() {
  if (!db) {
    const serviceAccount = JSON.parse(readFileSync(config.serviceAccountPath, 'utf8'));
    db = getFirestore(initializeApp({ credential: cert(serviceAccount) }));
  }
  return db;
}
