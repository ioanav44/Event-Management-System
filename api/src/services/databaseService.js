import { getDb } from '../config/firebase.js';

const PING_TIMEOUT_MS = 5000;

// Citire minima, doar ca sa aflam daca Firestore raspunde.
// Fara limita de timp, clientul Firestore reincearca zeci de secunde cand reteaua nu merge.
export async function pingDatabase() {
  let timer;
  const timeout = new Promise((resolve, reject) => {
    timer = setTimeout(
      () => reject(new Error(`Firestore nu a raspuns in ${PING_TIMEOUT_MS} ms`)),
      PING_TIMEOUT_MS,
    );
  });

  try {
    await Promise.race([getDb().collection('events').limit(1).get(), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
