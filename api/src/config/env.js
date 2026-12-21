// Citeste variabilele de mediu din fisierul .env si le exporta intr-un singur loc.
// Restul aplicatiei foloseste `config.port`, nu `process.env.PORT` direct.
import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};

export const isProduction = config.nodeEnv === 'production';
