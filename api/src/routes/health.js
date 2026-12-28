import { Router } from 'express';

import { pingDatabase } from '../services/databaseService.js';
import { HttpError } from '../utils/httpError.js';

// `checkDatabase` este parametru ca testele sa nu foloseasca baza de date reala.
export function createHealthRouter(checkDatabase = pingDatabase) {
  const router = Router();

  // GET /api/health -> verifica rapid ca API-ul functioneaza
  router.get('/', (req, res) => {
    res.status(200).json({
      status: 'ok',
      time: new Date().toISOString(),
    });
  });

  // GET /api/health/db -> verifica legatura cu Firestore
  router.get('/db', async (req, res) => {
    try {
      await checkDatabase();
    } catch (error) {
      // Cauza reala ramane in logul serverului, clientul primeste doar mesajul general.
      console.error('[FIRESTORE]', error);
      throw new HttpError(503, 'Baza de date nu este disponibilă');
    }
    res.status(200).json({ status: 'ok', database: 'firestore' });
  });

  return router;
}
