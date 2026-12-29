// Citeste variabilele de mediu din fisierul .env si le exporta intr-un singur loc.
// Restul aplicatiei foloseste `config.port`, nu `process.env.PORT` direct.
import 'dotenv/config';
import path from 'node:path';

// Folderul api/, ca sa gasim cheia indiferent de unde pornim serverul
const apiRoot = path.resolve(import.meta.dirname, '../..');

export const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  serviceAccountPath: path.resolve(
    apiRoot,
    process.env.FIREBASE_SERVICE_ACCOUNT_PATH || 'serviceAccountKey.json',
  ),
};

export const isProduction = config.nodeEnv === 'production';
